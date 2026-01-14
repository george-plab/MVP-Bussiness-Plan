/**
 * Datos por defecto del Plan Anual para la aplicación.
 * Estos datos se cargan cuando no hay datos en localStorage.
 * Basados en TestData/userplan.json
 */
export const defaultPlanData = {
    equity: '50000',
    debt: '0',
    openingExpenses: '5000',
    amortize3Years: true,
    incomes: [
        {
            id: Date.now(),
            label: 'Ingresos recurrentes',
            amount: '5000',
            isExtraordinary: false
        }
    ],
    expenses: [
        {
            id: Date.now() + 1,
            label: 'Local',
            amount: '1200',
            isFixed: true
        }
    ],
    loans: [
        {
            id: Date.now() + 2,
            label: 'Cuota préstamo',
            monthlyPayment: '300'
        }
    ],
    taxRate: '15',
    growthRate: '5'
};

/**
 * Datos por defecto de los Reportes para la aplicación.
 * Estos datos se cargan cuando no hay datos calculados en localStorage.
 * Basados en TestData/userreports.json
 */
export const defaultReportsData = {
    plData: {
        mbe: 50000,
        bne: 35000,
        baii: 35000,
        bai: 31400,
        bn: 26690
    },
    initialCash: 45000, // equity + debt - openingExpenses = 50000 + 0 - 5000
    cashFlow: [
        { month: 'Ene', value: 42000 },
        { month: 'Feb', value: 43500 },
        { month: 'Mar', value: 45000 },
        { month: 'Abr', value: 46500 },
        { month: 'May', value: 48000 },
        { month: 'Jun', value: 49500 },
        { month: 'Jul', value: 51000 },
        { month: 'Ago', value: 52500 },
        { month: 'Sep', value: 54000 },
        { month: 'Oct', value: 55500 },
        { month: 'Nov', value: 57000 },
        { month: 'Dic', value: 58500 }
    ],
    monthlyIncome: 5000,
    monthlyFixedExpenses: 1200,
    monthlyVariableExpenses: 0,
    monthlyBankPayments: 300,
    yearlyAmortization: 1666.67, // openingExpenses / 3
    extraordinaryResult: 0,
    equity: 50000,
    debt: 0,
    taxRate: 15,
    growthRate: 5,
    kpis: {
        roi: 0,
        liquidity_ratio: 0,
        asset_turnover: 0
    }
};

/**
 * Inicializa localStorage con datos por defecto si está vacío
 */
export function initializeDefaultData() {
    // Verificar si ya hay datos del plan en localStorage
    const savedPlan = localStorage.getItem('planAnualData');
    if (!savedPlan) {
        // Crear copias con IDs únicos para evitar conflictos
        const planData = {
            ...defaultPlanData,
            incomes: defaultPlanData.incomes.map((item, idx) => ({
                ...item,
                id: Date.now() + idx * 100
            })),
            expenses: defaultPlanData.expenses.map((item, idx) => ({
                ...item,
                id: Date.now() + 1000 + idx * 100
            })),
            loans: defaultPlanData.loans.map((item, idx) => ({
                ...item,
                id: Date.now() + 2000 + idx * 100
            }))
        };
        localStorage.setItem('planAnualData', JSON.stringify(planData));
        console.log('✓ Datos por defecto del Plan Anual cargados');
    }

    // Verificar si ya hay datos calculados en localStorage
    const savedCalc = localStorage.getItem('calculatedData');
    if (!savedCalc) {
        localStorage.setItem('calculatedData', JSON.stringify(defaultReportsData));
        console.log('✓ Datos por defecto de Reportes cargados');
    }
}

/**
 * Obtiene los datos del plan desde localStorage o los valores por defecto
 */
export function getPlanData() {
    const saved = localStorage.getItem('planAnualData');
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            console.error('Error parsing plan data:', e);
        }
    }
    return defaultPlanData;
}

/**
 * Obtiene los datos de reportes desde localStorage o los valores por defecto
 */
export function getReportsData() {
    const saved = localStorage.getItem('calculatedData');
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            console.error('Error parsing reports data:', e);
        }
    }
    return defaultReportsData;
}

/**
 * Guarda los datos del plan en localStorage
 */
export function savePlanData(data) {
    localStorage.setItem('planAnualData', JSON.stringify(data));
}

/**
 * Guarda los datos de reportes en localStorage
 */
export function saveReportsData(data) {
    localStorage.setItem('calculatedData', JSON.stringify(data));
}
