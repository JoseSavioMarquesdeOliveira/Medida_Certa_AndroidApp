import * as SQLite from 'expo-sqlite';

let dbInstance = null;

const initDatabase = async () => {
    try {
        dbInstance = await SQLite.openDatabaseAsync('EsquadroDB.db');

        await dbInstance.execAsync(`
            PRAGMA journal_mode = WAL;
            CREATE TABLE IF NOT EXISTS config (
                key TEXT PRIMARY KEY NOT NULL,
                company TEXT,
                owner TEXT,
                profession TEXT,
                phone TEXT,
                logo TEXT,
                createdAt TEXT
            );
            CREATE TABLE IF NOT EXISTS projects (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                client TEXT,
                title TEXT NOT NULL,
                date TEXT,
                status TEXT
            );
            CREATE TABLE IF NOT EXISTS files (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                projectId INTEGER,
                name TEXT,
                type TEXT,
                date TEXT,
                uri TEXT NOT NULL,
                FOREIGN KEY (projectId) REFERENCES projects (id)
            );
        `);
    } catch (error) {
        console.error("Erro ao inicializar o banco de dados:", error);
        throw error;
    }
};

const saveConfig = async (config) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const { company, owner, profession, phone, logo } = config;
    await dbInstance.runAsync(
        `INSERT OR REPLACE INTO config (key, company, owner, profession, phone, logo, createdAt)
         VALUES (?, ?, ?, ?, ?, ?, ?);`,
        ['appConfig', company, owner, profession, phone, logo, new Date().toISOString()]
    );
};

const getConfig = async () => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const row = await dbInstance.getFirstAsync('SELECT * FROM config WHERE key = ?;', 'appConfig');
    return row || null;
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

const addProject = async (project) => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const { client, title, date, status } = project;
    const result = await dbInstance.runAsync(
        'INSERT INTO projects (client, title, date, status) VALUES (?, ?, ?, ?);',
        [client, title, date, status]
    );
    return result.lastInsertRowId;
};

const getProjects = async () => {
    if (!dbInstance) throw new Error("Database not initialized.");
    const allRows = await dbInstance.getAllAsync('SELECT * FROM projects ORDER BY date DESC;');
    return allRows;
};

export { initDatabase, saveConfig, getConfig, deleteDatabase, addProject, getProjects };
