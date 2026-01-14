import { useState, useEffect } from 'react';
import { calculateTotal, calculateFullPL, calculateInitialCash, calculateMonthlyCashFlow } from '../utils/calculations';
import './PlanAnual.css';

// Default empty item generators
const createIncome = () => ({ id: Date.now(), label: '', amount: '', isExtraordinary: false });
const createExpense = () => ({ id: Date.now(), label: '', amount: '', isFixed: true });
const createLoan = () => ({ id: Date.now(), label: '', monthlyPayment: '' });

function PlanAnual() {
    // A) Inversión Inicial
    const [equity, setEquity] = useState('');
    const [debt, setDebt] = useState('');

    // B) Gastos Apertura
    const [openingExpenses, setOpeningExpenses] = useState('');
    const [amortize3Years, setAmortize3Years] = useState(true);

    // C) Ingresos (mensuales)
    const [incomes, setIncomes] = useState([createIncome()]);

    // D) Gastos (mensuales)
    const [expenses, setExpenses] = useState([createExpense()]);

    // E) Pagos a Acreedores (múltiples préstamos)
    const [loans, setLoans] = useState([createLoan()]);

    // F) Impuestos
    const [taxRate, setTaxRate] = useState('15');

    // G) Crecimiento anual
    const [growthRate, setGrowthRate] = useState('5');

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('planAnualData');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                setEquity(data.equity || '');
                setDebt(data.debt || '');
                setOpeningExpenses(data.openingExpenses || '');
                setAmortize3Years(data.amortize3Years ?? true);
                setIncomes(data.incomes?.length ? data.incomes : [createIncome()]);
                setExpenses(data.expenses?.length ? data.expenses : [createExpense()]);
                setLoans(data.loans?.length ? data.loans : [createLoan()]);
                setTaxRate(data.taxRate || '15');
                setGrowthRate(data.growthRate || '5');
            } catch (e) {
                console.error('Error loading saved data:', e);
            }
        }
    }, []);

    // Save to localStorage on changes
    useEffect(() => {
        const data = {
            equity,
            debt,
            openingExpenses,
            amortize3Years,
            incomes,
            expenses,
            loans,
            taxRate,
            growthRate
        };
        localStorage.setItem('planAnualData', JSON.stringify(data));
    }, [equity, debt, openingExpenses, amortize3Years, incomes, expenses, loans, taxRate, growthRate]);

    // Validate numeric input
    const validateNumeric = (value) => value === '' || /^\d*\.?\d*$/.test(value);

    // Income handlers
    const addIncome = () => setIncomes([...incomes, createIncome()]);
    const removeIncome = (id) => incomes.length > 1 && setIncomes(incomes.filter(i => i.id !== id));
    const updateIncome = (id, field, value) => {
        setIncomes(incomes.map(i => i.id === id ? { ...i, [field]: value } : i));
    };

    // Expense handlers
    const addExpense = () => setExpenses([...expenses, createExpense()]);
    const removeExpense = (id) => expenses.length > 1 && setExpenses(expenses.filter(e => e.id !== id));
    const updateExpense = (id, field, value) => {
        setExpenses(expenses.map(e => e.id === id ? { ...e, [field]: value } : e));
    };

    // Loan handlers
    const addLoan = () => setLoans([...loans, createLoan()]);
    const removeLoan = (id) => loans.length > 1 && setLoans(loans.filter(l => l.id !== id));
    const updateLoan = (id, field, value) => {
        setLoans(loans.map(l => l.id === id ? { ...l, [field]: value } : l));
    };

    // Calculate derived values
    const monthlyIncome = incomes
        .filter(i => !i.isExtraordinary)
        .reduce((sum, i) => sum + (parseFloat(i.amount) || 0), 0);

    const extraordinaryResult = incomes
        .filter(i => i.isExtraordinary)
        .reduce((sum, i) => sum + (parseFloat(i.amount) || 0), 0);

    const monthlyFixedExpenses = expenses
        .filter(e => e.isFixed)
        .reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);

    const monthlyVariableExpenses = expenses
        .filter(e => !e.isFixed)
        .reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);

    const monthlyBankPayments = loans.reduce((sum, l) => sum + (parseFloat(l.monthlyPayment) || 0), 0);

    const yearlyAmortization = amortize3Years && parseFloat(openingExpenses)
        ? parseFloat(openingExpenses) / 3
        : 0;

    // P&L Calculations
    const plData = calculateFullPL({
        monthlyIncome,
        monthlyVariableExpenses,
        monthlyFixedExpenses,
        yearlyAmortization,
        extraordinaryResult: extraordinaryResult * 12,
        monthlyBankPayments,
        taxRate: parseFloat(taxRate) || 15
    });

    // Cash calculations
    const initialCash = calculateInitialCash(
        parseFloat(equity) || 0,
        parseFloat(debt) || 0,
        parseFloat(openingExpenses) || 0
    );

    const cashFlow = calculateMonthlyCashFlow({
        initialCash,
        monthlyIncome,
        monthlyFixedExpenses,
        monthlyVariableExpenses,
        monthlyBankPayments,
        bai: plData.bai,
        taxRate: parseFloat(taxRate) || 15
    });

    // Save calculated data for Reportes page
    useEffect(() => {
        const calculatedData = {
            plData,
            initialCash,
            cashFlow,
            monthlyIncome,
            monthlyFixedExpenses,
            monthlyVariableExpenses,
            monthlyBankPayments,
            yearlyAmortization,
            extraordinaryResult: extraordinaryResult * 12,
            equity: parseFloat(equity) || 0,
            debt: parseFloat(debt) || 0,
            taxRate: parseFloat(taxRate) || 15,
            growthRate: parseFloat(growthRate) || 5
        };
        localStorage.setItem('calculatedData', JSON.stringify(calculatedData));
    }, [plData, initialCash, cashFlow, monthlyIncome, monthlyFixedExpenses, monthlyVariableExpenses, monthlyBankPayments, yearlyAmortization, extraordinaryResult, equity, debt, taxRate, growthRate]);

    return (
        <div className="plan-anual">
            <header className="page-header">
                <h1>Plan Anual Base</h1>
                <p className="page-subtitle">Define los datos financieros de tu negocio</p>
            </header>

            <div className="sections-grid">
                {/* A) Inversión Inicial */}
                <section className="glass-card">
                    <h2>A) Inversión Inicial</h2>
                    <div className="form-grid">
                        <div className="form-group">
                            <label htmlFor="equity">Aportación Propia (Equity) €</label>
                            <input
                                id="equity"
                                type="text"
                                value={equity}
                                onChange={(e) => validateNumeric(e.target.value) && setEquity(e.target.value)}
                                placeholder="0.00"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="debt">Financiación Terceros (Deuda) €</label>
                            <input
                                id="debt"
                                type="text"
                                value={debt}
                                onChange={(e) => validateNumeric(e.target.value) && setDebt(e.target.value)}
                                placeholder="0.00"
                            />
                        </div>
                    </div>
                    <div className="summary-box">
                        <span>Total Inversión:</span>
                        <strong>€{((parseFloat(equity) || 0) + (parseFloat(debt) || 0)).toFixed(2)}</strong>
                    </div>
                </section>

                {/* B) Gastos de Apertura */}
                <section className="glass-card">
                    <h2>B) Gastos de Apertura</h2>
                    <div className="form-group">
                        <label htmlFor="opening-expenses">Gastos de Inicio de Actividad €</label>
                        <input
                            id="opening-expenses"
                            type="text"
                            value={openingExpenses}
                            onChange={(e) => validateNumeric(e.target.value) && setOpeningExpenses(e.target.value)}
                            placeholder="0.00"
                        />
                    </div>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="amortize"
                            checked={amortize3Years}
                            onChange={(e) => setAmortize3Years(e.target.checked)}
                        />
                        <label htmlFor="amortize" className="checkbox-label">
                            Amortizar a 3 años
                        </label>
                    </div>
                    {amortize3Years && parseFloat(openingExpenses) > 0 && (
                        <div className="info-box">
                            <span>Amortización anual:</span>
                            <strong>€{yearlyAmortization.toFixed(2)}</strong>
                        </div>
                    )}
                </section>

                {/* C) Ingresos */}
                <section className="glass-card full-width">
                    <div className="section-header">
                        <h2>C) Ingresos Mensuales</h2>
                        <button onClick={addIncome} className="btn-success btn-small">
                            + Añadir Ingreso
                        </button>
                    </div>

                    <div className="items-list">
                        {incomes.map((income) => (
                            <div key={income.id} className="item-row">
                                <div className="form-group flex-2">
                                    <label>Concepto</label>
                                    <input
                                        type="text"
                                        value={income.label}
                                        onChange={(e) => updateIncome(income.id, 'label', e.target.value)}
                                        placeholder="Ej: Ventas mensuales"
                                    />
                                </div>
                                <div className="form-group flex-1">
                                    <label>Cantidad €/mes</label>
                                    <input
                                        type="text"
                                        value={income.amount}
                                        onChange={(e) => validateNumeric(e.target.value) && updateIncome(income.id, 'amount', e.target.value)}
                                        placeholder="0.00"
                                    />
                                </div>
                                <div className="form-group checkbox-cell">
                                    <label className="small-label">Extraordinario</label>
                                    <input
                                        type="checkbox"
                                        checked={income.isExtraordinary}
                                        onChange={(e) => updateIncome(income.id, 'isExtraordinary', e.target.checked)}
                                        title="Marcar si es un ingreso extraordinario (no recurrente)"
                                    />
                                </div>
                                <button
                                    onClick={() => removeIncome(income.id)}
                                    className="btn-danger btn-small"
                                    disabled={incomes.length === 1}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="summary-row">
                        <div className="summary-item">
                            <span>Ingresos regulares:</span>
                            <strong className="text-blue">€{monthlyIncome.toFixed(2)}/mes</strong>
                        </div>
                        <div className="summary-item">
                            <span>Extraordinarios:</span>
                            <strong className="text-purple">€{extraordinaryResult.toFixed(2)}/mes</strong>
                        </div>
                        <div className="summary-item highlight">
                            <span>Total Anual:</span>
                            <strong>€{((monthlyIncome + extraordinaryResult) * 12).toFixed(2)}</strong>
                        </div>
                    </div>
                </section>

                {/* D) Gastos */}
                <section className="glass-card full-width">
                    <div className="section-header">
                        <h2>D) Gastos Mensuales</h2>
                        <button onClick={addExpense} className="btn-success btn-small">
                            + Añadir Gasto
                        </button>
                    </div>

                    <div className="items-list">
                        {expenses.map((expense) => (
                            <div key={expense.id} className="item-row">
                                <div className="form-group flex-2">
                                    <label>Concepto</label>
                                    <input
                                        type="text"
                                        value={expense.label}
                                        onChange={(e) => updateExpense(expense.id, 'label', e.target.value)}
                                        placeholder="Ej: Alquiler, Materiales"
                                    />
                                </div>
                                <div className="form-group flex-1">
                                    <label>Cantidad €/mes</label>
                                    <input
                                        type="text"
                                        value={expense.amount}
                                        onChange={(e) => validateNumeric(e.target.value) && updateExpense(expense.id, 'amount', e.target.value)}
                                        placeholder="0.00"
                                    />
                                </div>
                                <div className="form-group toggle-cell">
                                    <label className="small-label">Tipo</label>
                                    <div className="toggle-wrapper" title={expense.isFixed ? 'Fijo: ej. alquiler' : 'Variable: % coste producción'}>
                                        <span className={!expense.isFixed ? 'active' : ''}>Var</span>
                                        <button
                                            type="button"
                                            className={`toggle-btn ${expense.isFixed ? 'fixed' : 'variable'}`}
                                            onClick={() => updateExpense(expense.id, 'isFixed', !expense.isFixed)}
                                        >
                                            <span className="toggle-knob"></span>
                                        </button>
                                        <span className={expense.isFixed ? 'active' : ''}>Fijo</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeExpense(expense.id)}
                                    className="btn-danger btn-small"
                                    disabled={expenses.length === 1}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="summary-row">
                        <div className="summary-item">
                            <span>Gastos fijos:</span>
                            <strong className="text-orange">€{monthlyFixedExpenses.toFixed(2)}/mes</strong>
                        </div>
                        <div className="summary-item">
                            <span>Gastos variables:</span>
                            <strong className="text-pink">€{monthlyVariableExpenses.toFixed(2)}/mes</strong>
                        </div>
                        <div className="summary-item highlight">
                            <span>Total Anual:</span>
                            <strong className="text-red">€{((monthlyFixedExpenses + monthlyVariableExpenses) * 12).toFixed(2)}</strong>
                        </div>
                    </div>
                </section>

                {/* E) Pagos a Acreedores */}
                <section className="glass-card full-width">
                    <div className="section-header">
                        <h2>E) Pagos a Acreedores</h2>
                        <button onClick={addLoan} className="btn-success btn-small">
                            + Añadir Préstamo
                        </button>
                    </div>
                    <p className="section-hint">Introduce los pagos mensuales estimados para cada préstamo (capital + intereses)</p>

                    <div className="items-list">
                        {loans.map((loan) => (
                            <div key={loan.id} className="item-row">
                                <div className="form-group flex-2">
                                    <label>Descripción</label>
                                    <input
                                        type="text"
                                        value={loan.label}
                                        onChange={(e) => updateLoan(loan.id, 'label', e.target.value)}
                                        placeholder="Ej: Préstamo bancario, Ayuda ICO"
                                    />
                                </div>
                                <div className="form-group flex-1">
                                    <label>Pago Mensual €</label>
                                    <input
                                        type="text"
                                        value={loan.monthlyPayment}
                                        onChange={(e) => validateNumeric(e.target.value) && updateLoan(loan.id, 'monthlyPayment', e.target.value)}
                                        placeholder="0.00"
                                    />
                                </div>
                                <button
                                    onClick={() => removeLoan(loan.id)}
                                    className="btn-danger btn-small"
                                    disabled={loans.length === 1}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="summary-row">
                        <div className="summary-item">
                            <span>Total mensual:</span>
                            <strong className="text-red">€{monthlyBankPayments.toFixed(2)}/mes</strong>
                        </div>
                        <div className="summary-item highlight">
                            <span>Total Anual:</span>
                            <strong className="text-red">€{(monthlyBankPayments * 12).toFixed(2)}</strong>
                        </div>
                    </div>
                </section>

                {/* F) & G) Otros Datos */}
                <section className="glass-card">
                    <h2>F) Impuestos</h2>
                    <div className="form-group">
                        <label htmlFor="tax-rate">Tipo Impositivo (%)</label>
                        <input
                            id="tax-rate"
                            type="text"
                            value={taxRate}
                            onChange={(e) => validateNumeric(e.target.value) && setTaxRate(e.target.value)}
                            placeholder="15"
                        />
                    </div>
                </section>

                <section className="glass-card">
                    <h2>G) Crecimiento Anual</h2>
                    <div className="form-group">
                        <label htmlFor="growth-rate">Estimación de Crecimiento (%)</label>
                        <input
                            id="growth-rate"
                            type="text"
                            value={growthRate}
                            onChange={(e) => validateNumeric(e.target.value) && setGrowthRate(e.target.value)}
                            placeholder="5"
                        />
                    </div>
                </section>

                {/* P&L Summary */}
                <section className="glass-card full-width pl-summary">
                    <h2>Pérdidas y Ganancias Anual</h2>

                    <div className="pl-grid">
                        <div className="pl-item">
                            <div className="pl-label">
                                MBE
                                <span className="pl-tooltip">Margen Bruto de Explotación</span>
                            </div>
                            <div className="pl-value">{plData.mbe.toFixed(2)} €</div>
                            <div className="pl-formula">Ingresos×12 - Gastos variables×12</div>
                        </div>

                        <div className="pl-item">
                            <div className="pl-label">
                                BNE
                                <span className="pl-tooltip">Beneficio Neto de Explotación</span>
                            </div>
                            <div className="pl-value">{plData.bne.toFixed(2)} €</div>
                            <div className="pl-formula">MBE - Gastos fijos×12 - Amortizaciones</div>
                        </div>

                        <div className="pl-item">
                            <div className="pl-label">
                                BAII
                                <span className="pl-tooltip">Beneficio Antes de Impuestos e Intereses</span>
                            </div>
                            <div className="pl-value">{plData.baii.toFixed(2)} €</div>
                            <div className="pl-formula">BNE + Resultado extraordinario</div>
                        </div>

                        <div className="pl-item">
                            <div className="pl-label">
                                BAI
                                <span className="pl-tooltip">Beneficio Antes de Impuestos</span>
                            </div>
                            <div className="pl-value">{plData.bai.toFixed(2)} €</div>
                            <div className="pl-formula">BAII - (bank_payments×12)</div>
                        </div>

                        <div className="pl-item highlight">
                            <div className="pl-label">
                                BN
                                <span className="pl-tooltip">Beneficio Neto</span>
                            </div>
                            <div className={`pl-value ${plData.bn >= 0 ? 'positive' : 'negative'}`}>
                                {plData.bn >= 0 ? '+' : ''}{plData.bn.toFixed(2)} €
                            </div>
                            <div className="pl-formula">BAI × (1 - Tax)</div>
                        </div>
                    </div>
                </section>

                {/* Cash Summary */}
                <section className="glass-card full-width cash-summary">
                    <h2>Tesorería</h2>

                    <div className="cash-initial">
                        <span>Caja Inicial:</span>
                        <strong className={initialCash >= 0 ? 'positive' : 'negative'}>
                            €{initialCash.toFixed(2)}
                        </strong>
                        <span className="cash-formula">(Equity + Deuda - Gastos Apertura)</span>
                    </div>

                    <div className="cash-flow-preview">
                        <h3>Flujo de Caja - Fin de Año</h3>
                        <div className={`cash-year-end ${cashFlow[11]?.value >= 0 ? 'positive' : 'negative'}`}>
                            €{cashFlow[11]?.value?.toFixed(2) || '0.00'}
                        </div>
                        <p className="cash-hint">Ver detalle mensual en Reportes →</p>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default PlanAnual;
