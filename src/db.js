import * as SQLite from 'expo-sqlite';

let dbInstance = null;

const initDatabase = async () => {
    try {
        dbInstance = await SQLite.openDatabaseAsync('EsquadroDB.db');

        await dbInstance.execAsync(`
            PRAGMA journal_mode = WAL;

            -- 1. User/Provider Profile (Replaces 'config')
            CREATE TABLE IF NOT EXISTS profiles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                company_name TEXT,
                user_name TEXT,
                profession TEXT,
                contact_phone TEXT,
                contact_email TEXT,
                cpf_cnpj TEXT,
                logo_uri TEXT
            );

            -- 2. Budgets (Replaces 'projects')
            CREATE TABLE IF NOT EXISTS budgets (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                profile_id INTEGER NOT NULL,
                title TEXT NOT NULL,
                client_name TEXT,
                client_contact TEXT,
                location_text TEXT,
                location_coords TEXT, -- Store as "lat,lng"
                status TEXT NOT NULL DEFAULT 'draft', -- 'draft', 'confirmed'
                total_discount_type TEXT DEFAULT 'percentage', -- 'percentage', 'fixed'
                total_discount_value REAL DEFAULT 0,
                grand_total REAL DEFAULT 0,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL,
                FOREIGN KEY (profile_id) REFERENCES profiles (id)
            );

            -- 3. Catalog Items (New Table)
            CREATE TABLE IF NOT EXISTS catalog_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                profile_id INTEGER NOT NULL,
                type TEXT NOT NULL, -- 'service', 'product', 'observation'
                title TEXT NOT NULL,
                description TEXT,
                unit TEXT, -- e.g., 'm²', 'un', 'h'
                unit_price REAL,
                photo_uri TEXT,
                measurement_formula_id INTEGER, -- Link to custom formulas
                FOREIGN KEY (profile_id) REFERENCES profiles (id),
                FOREIGN KEY (measurement_formula_id) REFERENCES measurement_formulas (id)
            );

            -- 4. Budget Line Items (New Table for Services & Products)
            CREATE TABLE IF NOT EXISTS budget_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                budget_id INTEGER NOT NULL,
                source_catalog_id INTEGER, -- Optional: tracks if it came from the catalog
                type TEXT NOT NULL, -- 'service', 'product'
                title TEXT NOT NULL,
                description TEXT,
                unit TEXT,
                quantity REAL NOT NULL,
                unit_price REAL,
                price_type TEXT NOT NULL DEFAULT 'per_unit', -- 'per_unit', 'fixed', 'tbd'
                measurements_json TEXT, -- Store user inputs for custom formulas as JSON
                item_discount_type TEXT DEFAULT 'percentage',
                item_discount_value REAL DEFAULT 0,
                subtotal REAL,
                FOREIGN KEY (budget_id) REFERENCES budgets (id) ON DELETE CASCADE,
                FOREIGN KEY (source_catalog_id) REFERENCES catalog_items (id)
            );

            -- 5. Budget Observations (New Table)
            CREATE TABLE IF NOT EXISTS budget_observations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                budget_id INTEGER NOT NULL,
                text TEXT NOT NULL,
                is_internal BOOLEAN DEFAULT 0, -- For internal notes not shown to clients
                FOREIGN KEY (budget_id) REFERENCES budgets (id) ON DELETE CASCADE
            );

            -- 6. Custom Measurement Formulas (New Table)
            CREATE TABLE IF NOT EXISTS measurement_formulas (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                profile_id INTEGER NOT NULL,
                name TEXT NOT NULL,
                formula_json TEXT NOT NULL, -- Store the visual formula structure as JSON
                FOREIGN KEY (profile_id) REFERENCES profiles (id)
            );

            -- 7. Calendar Events (New Table)
            CREATE TABLE IF NOT EXISTS calendar_events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                profile_id INTEGER NOT NULL,
                budget_id INTEGER, -- Optional: link to a budget
                title TEXT NOT NULL,
                start_time TEXT NOT NULL,
                end_time TEXT,
                status TEXT NOT NULL, -- 'completed', 'attention', 'expired', 'reminder', 'mandatory'
                FOREIGN KEY (profile_id) REFERENCES profiles (id),
                FOREIGN KEY (budget_id) REFERENCES budgets (id) ON DELETE CASCADE
            );
        `);
    } catch (error) {
        console.error("Erro ao inicializar o banco de dados:", error);
        throw error;
    }
};

const deleteDatabase = async () => {
    if (!dbInstance) {
        // If the db isn't even open, we can just try to delete the file
        await SQLite.deleteDatabaseAsync('EsquadroDB.db').catch(() => {}); // Ignore errors if file doesn't exist
        return;
    }
    await dbInstance.closeAsync();
    await SQLite.deleteDatabaseAsync('EsquadroDB.db');
    dbInstance = null; // Clear the instance
};

const getProfile = async () => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const row = await dbInstance.getFirstAsync('SELECT * FROM profiles LIMIT 1;');
    return row || null;
};

const saveProfile = async (profileData) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const { company_name, user_name, profession, contact_phone, contact_email, cpf_cnpj, logo_uri } = profileData;
    
    const existingProfile = await getProfile();

    if (existingProfile) {
        await dbInstance.runAsync(
            `UPDATE profiles SET company_name = ?, user_name = ?, profession = ?, contact_phone = ?, contact_email = ?, cpf_cnpj = ?, logo_uri = ? WHERE id = ?;`,
            [company_name, user_name, profession, contact_phone, contact_email, cpf_cnpj, logo_uri, existingProfile.id]
        );
    } else {
        await dbInstance.runAsync(
            `INSERT INTO profiles (company_name, user_name, profession, contact_phone, contact_email, cpf_cnpj, logo_uri)
             VALUES (?, ?, ?, ?, ?, ?, ?);`,
            [company_name, user_name, profession, contact_phone, contact_email, cpf_cnpj, logo_uri]
        );
    }
};

const createDraftBudget = async (title, profile_id) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const now = new Date().toISOString();
    const result = await dbInstance.runAsync(
        `INSERT INTO budgets (profile_id, title, status, created_at, updated_at)
         VALUES (?, ?, 'draft', ?, ?);`,
        [profile_id, title, now, now]
    );
    return result.lastInsertRowId;
};

const updateBudget = async (budgetId, data) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const now = new Date().toISOString();
    const fields = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(data), now, budgetId];
    
    await dbInstance.runAsync(
        `UPDATE budgets SET ${fields}, updated_at = ? WHERE id = ?;`,
        values
    );
};

const getBudget = async (budgetId) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const budget = await dbInstance.getFirstAsync('SELECT * FROM budgets WHERE id = ?;', budgetId);
    if (budget) {
        budget.items = await dbInstance.getAllAsync('SELECT * FROM budget_items WHERE budget_id = ?;', budgetId);
        budget.observations = await dbInstance.getAllAsync('SELECT * FROM budget_observations WHERE budget_id = ?;', budgetId);
    }
    return budget;
};

const getAllBudgets = async () => {
    if (!dbInstance) throw new Error("Database not initialized.");
    return await dbInstance.getAllAsync('SELECT * FROM budgets ORDER BY updated_at DESC;');
};

const confirmBudget = async (budgetId) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const now = new Date().toISOString();
    await dbInstance.runAsync(
        `UPDATE budgets SET status = 'confirmed', updated_at = ? WHERE id = ?;`,
        [now, budgetId]
    );
};

const deleteBudget = async (budgetId) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    await dbInstance.runAsync('DELETE FROM budgets WHERE id = ?;', budgetId);
};

const addBudgetItem = async (budgetId, itemData) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const { source_catalog_id, type, title, description, unit, quantity, unit_price, price_type, measurements_json, item_discount_type, item_discount_value, subtotal } = itemData;
    const result = await dbInstance.runAsync(
        `INSERT INTO budget_items (budget_id, source_catalog_id, type, title, description, unit, quantity, unit_price, price_type, measurements_json, item_discount_type, item_discount_value, subtotal)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
        [budgetId, source_catalog_id, type, title, description, unit, quantity, unit_price, price_type, measurements_json, item_discount_type, item_discount_value, subtotal]
    );
    return result.lastInsertRowId;
};

const updateBudgetItem = async (itemId, data) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const fields = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(data), itemId];
    
    await dbInstance.runAsync(
        `UPDATE budget_items SET ${fields} WHERE id = ?;`,
        values
    );
};

const removeBudgetItem = async (itemId) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    await dbInstance.runAsync('DELETE FROM budget_items WHERE id = ?;', itemId);
};

const addBudgetObservation = async (budgetId, obsData) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const { text, is_internal } = obsData;
    const result = await dbInstance.runAsync(
        `INSERT INTO budget_observations (budget_id, text, is_internal)
         VALUES (?, ?, ?);`,
        [budgetId, text, is_internal]
    );
    return result.lastInsertRowId;
};

const updateBudgetObservation = async (obsId, data) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const fields = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(data), obsId];
    
    await dbInstance.runAsync(
        `UPDATE budget_observations SET ${fields} WHERE id = ?;`,
        values
    );
};

const removeBudgetObservation = async (obsId) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    await dbInstance.runAsync('DELETE FROM budget_observations WHERE id = ?;', obsId);
};

const getCatalogItems = async (typeFilter = null) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    let query = 'SELECT * FROM catalog_items';
    const params = [];
    if (typeFilter) {
        query += ' WHERE type = ?';
        params.push(typeFilter);
    }
    return await dbInstance.getAllAsync(query, params);
};

const addCatalogItem = async (itemData) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const { profile_id, type, title, description, unit, unit_price, photo_uri, measurement_formula_id } = itemData;
    const result = await dbInstance.runAsync(
        `INSERT INTO catalog_items (profile_id, type, title, description, unit, unit_price, photo_uri, measurement_formula_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?);`,
        [profile_id, type, title, description, unit, unit_price, photo_uri, measurement_formula_id]
    );
    return result.lastInsertRowId;
};

const updateCatalogItem = async (itemId, data) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const fields = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(data), itemId];
    
    await dbInstance.runAsync(
        `UPDATE catalog_items SET ${fields} WHERE id = ?;`,
        values
    );
};

const deleteCatalogItem = async (itemId) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    
    const usage = await dbInstance.getFirstAsync(
        'SELECT 1 FROM budget_items WHERE source_catalog_id = ? LIMIT 1;',
        itemId
    );

    if (usage) {
        throw new Error("Cannot delete catalog item that is in use in a budget.");
    }

    await dbInstance.runAsync('DELETE FROM catalog_items WHERE id = ?;', itemId);
};

// Calendar Event Functions
const getCalendarEvents = async () => {
    if (!dbInstance) throw new Error("Database not initialized.");
    return await dbInstance.getAllAsync('SELECT * FROM calendar_events ORDER BY start_time DESC;');
};

const addCalendarEvent = async (eventData) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const { profile_id, budget_id, title, start_time, end_time, status } = eventData;
    const result = await dbInstance.runAsync(
        `INSERT INTO calendar_events (profile_id, budget_id, title, start_time, end_time, status)
         VALUES (?, ?, ?, ?, ?, ?);`,
        [profile_id, budget_id, title, start_time, end_time, status]
    );
    return result.lastInsertRowId;
};

const updateCalendarEvent = async (eventId, data) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const fields = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(data), eventId];
    
    await dbInstance.runAsync(
        `UPDATE calendar_events SET ${fields} WHERE id = ?;`,
        values
    );
};

const deleteCalendarEvent = async (eventId) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    await dbInstance.runAsync('DELETE FROM calendar_events WHERE id = ?;', eventId);
};

// Measurement Formula Functions
const getMeasurementFormulas = async () => {
    if (!dbInstance) throw new Error("Database not initialized.");
    return await dbInstance.getAllAsync('SELECT * FROM measurement_formulas;');
};

const addMeasurementFormula = async (formulaData) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const { profile_id, name, formula_json } = formulaData;
    const result = await dbInstance.runAsync(
        `INSERT INTO measurement_formulas (profile_id, name, formula_json)
         VALUES (?, ?, ?);`,
        [profile_id, name, formula_json]
    );
    return result.lastInsertRowId;
};

const updateMeasurementFormula = async (formulaId, data) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const fields = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(data), formulaId];
    
    await dbInstance.runAsync(
        `UPDATE measurement_formulas SET ${fields} WHERE id = ?;`,
        values
    );
};

const deleteMeasurementFormula = async (formulaId) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    await dbInstance.runAsync('DELETE FROM measurement_formulas WHERE id = ?;', formulaId);
};

export { 
    initDatabase, 
    deleteDatabase, 
    getProfile, 
    saveProfile, 
    createDraftBudget, 
    updateBudget, 
    getBudget, 
    getAllBudgets, 
    confirmBudget, 
    deleteBudget, 
    addBudgetItem, 
    updateBudgetItem, 
    removeBudgetItem, 
    addBudgetObservation, 
    updateBudgetObservation, 
    removeBudgetObservation, 
    getCatalogItems, 
    addCatalogItem, 
    updateCatalogItem, 
    deleteCatalogItem,
    getCalendarEvents,
    addCalendarEvent,
    updateCalendarEvent,
    deleteCalendarEvent,
    getMeasurementFormulas,
    addMeasurementFormula,
    updateMeasurementFormula,
    deleteMeasurementFormula
};
