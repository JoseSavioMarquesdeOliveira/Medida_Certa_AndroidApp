// src/utils/budgetCalculator.js

/**
 * Calculates the totals for a given budget.
 * @param {object} budget - The budget object from the database, including its items.
 * @returns {object} An object containing the calculated grand_total and potentially updated budget items with their subtotals.
 */
export const calculateBudgetTotals = (budget) => {
    if (!budget || !budget.items) {
        return { grand_total: 0, items: [] };
    }

    let grandTotal = 0;
    const updatedItems = budget.items.map(item => {
        let itemSubtotal = 0;

        // Calculate item base price based on type and quantity
        if (item.price_type === 'per_unit' && item.unit_price && item.quantity) {
            itemSubtotal = item.unit_price * item.quantity;
        } else if (item.price_type === 'fixed' && item.unit_price) { // Assuming unit_price stores the fixed price
            itemSubtotal = item.unit_price;
        }
        // 'tbd' (to be defined) items don't add to the total for now

        // Apply item-level discount
        if (item.item_discount_value > 0) {
            if (item.item_discount_type === 'percentage') {
                itemSubtotal -= itemSubtotal * (item.item_discount_value / 100);
            } else if (item.item_discount_type === 'fixed') {
                itemSubtotal -= item.item_discount_value;
            }
        }
        
        grandTotal += itemSubtotal;
        return { ...item, subtotal: itemSubtotal };
    });

    // Apply budget-level discount (total_discount)
    if (budget.total_discount_value > 0) {
        if (budget.total_discount_type === 'percentage') {
            grandTotal -= grandTotal * (budget.total_discount_value / 100);
        } else if (budget.total_discount_type === 'fixed') {
            grandTotal -= budget.total_discount_value;
        }
    }

    return { grand_total: grandTotal, items: updatedItems };
};
