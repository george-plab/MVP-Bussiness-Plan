/**
 * Financial calculation utilities for P&L and Cash Flow
 */

// Calculate total from array of items with amount field
export const calculateTotal = (items) => {
    return items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
};

// Calculate MBE (Margen Bruto de Explotación)
// MBE = Ingresos brutos × 12 - Gastos variables × 12
export const calculateMBE = (monthlyIncome, monthlyVariableExpenses) => {
    return (monthlyIncome * 12) - (monthlyVariableExpenses * 12);
};

// Calculate BNE (Beneficio Neto de Explotación)
// BNE = MBE - Gastos fijos × 12 - Amortizaciones
export const calculateBNE = (mbe, monthlyFixedExpenses, yearlyAmortization) => {
    return mbe - (monthlyFixedExpenses * 12) - yearlyAmortization;
};

// Calculate BAII (Beneficio Antes de Impuestos e Intereses)
// BAII = BNE + Resultado extraordinario
export const calculateBAII = (bne, extraordinaryResult) => {
    return bne + (extraordinaryResult || 0);
};

// Calculate BAI (Beneficio Antes de Impuestos)
// BAI = BAII - (bank_payments × 12)
export const calculateBAI = (baii, monthlyBankPayments) => {
    return baii - (monthlyBankPayments * 12);
};

// Calculate BN (Beneficio Neto)
// BN = BAI × (1 - Tax)
export const calculateBN = (bai, taxRate) => {
    return bai * (1 - (taxRate / 100));
};

// Calculate initial cash (Caja inicial)
// Caja = Equity + Deuda - Gastos Apertura
export const calculateInitialCash = (equity, debt, openingExpenses) => {
    return equity + debt - openingExpenses;
};

// Calculate monthly cash flow for 12 months
// Returns array of 12 monthly cash values
export const calculateMonthlyCashFlow = (data) => {
    const {
        initialCash,
        monthlyIncome,
        monthlyFixedExpenses,
        monthlyVariableExpenses,
        monthlyBankPayments,
        bai,
        taxRate
    } = data;

    const cashFlow = [];
    let currentCash = initialCash;

    for (let month = 0; month < 12; month++) {
        // Add income, subtract expenses
        currentCash = currentCash + monthlyIncome - monthlyFixedExpenses - monthlyVariableExpenses - monthlyBankPayments;

        // In May (month 4, 0-indexed), subtract tax payment
        if (month === 4) {
            const taxPayment = bai * (taxRate / 100);
            currentCash -= taxPayment;
        }

        cashFlow.push({
            month: getMonthName(month),
            value: currentCash
        });
    }

    return cashFlow;
};

// Get month name in Spanish
const getMonthName = (monthIndex) => {
    const months = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    return months[monthIndex];
};

// Calculate ROI
// ROI = (BN / Inversión inicial) × 100
export const calculateROI = (netProfit, initialInvestment) => {
    if (initialInvestment === 0) return 0;
    return (netProfit / initialInvestment) * 100;
};

// Calculate Liquidity Ratio
// Ratio de liquidez = Activos corrientes / Pasivos corrientes
export const calculateLiquidityRatio = (currentAssets, currentLiabilities) => {
    if (currentLiabilities === 0) return 0;
    return currentAssets / currentLiabilities;
};

// Calculate Asset Turnover
// Rotación de activos = Ventas netas / Activos totales promedio
export const calculateAssetTurnover = (netSales, averageTotalAssets) => {
    if (averageTotalAssets === 0) return 0;
    return netSales / averageTotalAssets;
};

// Project data for future years with growth rate
export const projectYear = (baseData, growthRate, yearNumber) => {
    const growthMultiplier = Math.pow(1 + (growthRate / 100), yearNumber);

    return {
        ...baseData,
        monthlyIncome: baseData.monthlyIncome * growthMultiplier,
        // Expenses grow at half the rate (assumption)
        monthlyVariableExpenses: baseData.monthlyVariableExpenses * Math.pow(1 + (growthRate / 200), yearNumber),
        monthlyFixedExpenses: baseData.monthlyFixedExpenses * Math.pow(1 + (growthRate / 200), yearNumber)
    };
};

// Calculate all P&L metrics at once
export const calculateFullPL = (data) => {
    const {
        monthlyIncome,
        monthlyVariableExpenses,
        monthlyFixedExpenses,
        yearlyAmortization,
        extraordinaryResult,
        monthlyBankPayments,
        taxRate
    } = data;

    const mbe = calculateMBE(monthlyIncome, monthlyVariableExpenses);
    const bne = calculateBNE(mbe, monthlyFixedExpenses, yearlyAmortization);
    const baii = calculateBAII(bne, extraordinaryResult);
    const bai = calculateBAI(baii, monthlyBankPayments);
    const bn = calculateBN(bai, taxRate);

    return { mbe, bne, baii, bai, bn };
};
