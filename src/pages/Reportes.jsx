import { useState, useEffect } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { calculateFullPL, calculateROI, projectYear } from '../utils/calculations';
import { getReportsData } from '../utils/defaultData';
import './Reportes.css';

// Register Chart.js components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

function Reportes() {
    // Obtener datos (localStorage o por defecto)
    const [data, setData] = useState(() => getReportsData());

    // Actualizar cuando cambian los datos calculados en localStorage
    useEffect(() => {
        const handleStorageChange = () => {
            setData(getReportsData());
        };

        // Escuchar cambios en localStorage desde otras pestañas
        window.addEventListener('storage', handleStorageChange);

        // También refrescar al montar el componente
        setData(getReportsData());

        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    // Siempre hay datos disponibles (por defecto o del usuario)

    const {
        plData,
        cashFlow,
        monthlyIncome,
        monthlyFixedExpenses,
        monthlyVariableExpenses,
        monthlyBankPayments,
        yearlyAmortization,
        extraordinaryResult,
        equity,
        debt,
        taxRate,
        growthRate,
        initialCash
    } = data;

    // Project 3 years
    const baseData = {
        monthlyIncome,
        monthlyVariableExpenses,
        monthlyFixedExpenses,
        yearlyAmortization,
        extraordinaryResult,
        monthlyBankPayments,
        taxRate
    };

    const year1 = calculateFullPL(baseData);
    const year2Data = projectYear(baseData, growthRate, 1);
    const year2 = calculateFullPL(year2Data);
    const year3Data = projectYear(baseData, growthRate, 2);
    const year3 = calculateFullPL(year3Data);

    // Annual Income vs Expenses Chart
    const annualComparisonData = {
        labels: ['Año 1', 'Año 2', 'Año 3'],
        datasets: [
            {
                label: 'Ingresos Brutos',
                data: [
                    monthlyIncome * 12,
                    year2Data.monthlyIncome * 12,
                    year3Data.monthlyIncome * 12
                ],
                backgroundColor: 'rgba(79, 172, 254, 0.8)',
                borderColor: 'rgba(79, 172, 254, 1)',
                borderWidth: 2
            },
            {
                label: 'Gastos Totales',
                data: [
                    (monthlyFixedExpenses + monthlyVariableExpenses) * 12,
                    (year2Data.monthlyFixedExpenses + year2Data.monthlyVariableExpenses) * 12,
                    (year3Data.monthlyFixedExpenses + year3Data.monthlyVariableExpenses) * 12
                ],
                backgroundColor: 'rgba(245, 87, 108, 0.8)',
                borderColor: 'rgba(245, 87, 108, 1)',
                borderWidth: 2
            }
        ]
    };

    // P&L Metrics by Year
    const plMetricsData = {
        labels: ['Año 1', 'Año 2', 'Año 3'],
        datasets: [
            {
                label: 'MBE',
                data: [year1.mbe, year2.mbe, year3.mbe],
                backgroundColor: 'rgba(102, 126, 234, 0.8)',
            },
            {
                label: 'BNE',
                data: [year1.bne, year2.bne, year3.bne],
                backgroundColor: 'rgba(240, 147, 251, 0.8)',
            },
            {
                label: 'BAII',
                data: [year1.baii, year2.baii, year3.baii],
                backgroundColor: 'rgba(0, 242, 254, 0.8)',
            },
            {
                label: 'BN',
                data: [year1.bn, year2.bn, year3.bn],
                backgroundColor: 'rgba(67, 233, 123, 0.8)',
            }
        ]
    };

    // Cash Flow Chart
    const cashFlowData = {
        labels: cashFlow.map(cf => cf.month),
        datasets: [
            {
                label: 'Flujo de Caja',
                data: cashFlow.map(cf => cf.value),
                fill: true,
                backgroundColor: 'rgba(79, 172, 254, 0.2)',
                borderColor: 'rgba(79, 172, 254, 1)',
                borderWidth: 2,
                tension: 0.4,
                pointBackgroundColor: 'rgba(79, 172, 254, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4
            }
        ]
    };

    // Expense Distribution (Doughnut)
    const totalFixed = monthlyFixedExpenses * 12;
    const totalVariable = monthlyVariableExpenses * 12;
    const totalBankPayments = monthlyBankPayments * 12;

    const expenseDistributionData = {
        labels: ['Gastos Fijos', 'Gastos Variables', 'Pagos Acreedores'],
        datasets: [
            {
                data: [totalFixed, totalVariable, totalBankPayments],
                backgroundColor: [
                    'rgba(79, 172, 254, 0.8)',
                    'rgba(240, 147, 251, 0.8)',
                    'rgba(245, 87, 108, 0.8)'
                ],
                borderColor: [
                    'rgba(79, 172, 254, 1)',
                    'rgba(240, 147, 251, 1)',
                    'rgba(245, 87, 108, 1)'
                ],
                borderWidth: 2
            }
        ]
    };

    // Calculate ROI
    const totalInvestment = equity + debt;
    const roi = calculateROI(plData.bn, totalInvestment);

    // Calculate Liquidity Ratio (simplified: cash at year end / annual bank payments)
    const yearEndCash = cashFlow[11]?.value || 0;
    const liquidityRatio = totalBankPayments > 0 ? yearEndCash / totalBankPayments : 0;

    // Calculate Asset Turnover (simplified: annual income / total investment)
    const assetTurnover = totalInvestment > 0 ? (monthlyIncome * 12) / totalInvestment : 0;

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    color: 'rgba(255, 255, 255, 0.7)',
                    padding: 20,
                    font: {
                        family: 'Inter'
                    }
                }
            }
        },
        scales: {
            x: {
                ticks: { color: 'rgba(255, 255, 255, 0.7)' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' }
            },
            y: {
                ticks: { color: 'rgba(255, 255, 255, 0.7)' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' }
            }
        }
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    color: 'rgba(255, 255, 255, 0.7)',
                    padding: 15,
                    font: {
                        family: 'Inter'
                    }
                }
            }
        }
    };

    return (
        <div className="reportes">
            <header className="page-header">
                <h1>Reportes Financieros</h1>
                <p className="page-subtitle">Visualización de métricas y proyecciones</p>
            </header>

            {/* KPI Cards */}
            <div className="kpi-grid">
                <div className="kpi-card roi">
                    <div className="kpi-icon">📈</div>
                    <div className="kpi-content">
                        <span className="kpi-label">ROI</span>
                        <span className={`kpi-value ${roi >= 0 ? 'positive' : 'negative'}`}>
                            {roi.toFixed(1)}%
                        </span>
                    </div>
                    <div className="kpi-formula">BN / Inversión × 100</div>
                </div>

                <div className="kpi-card liquidity">
                    <div className="kpi-icon">💧</div>
                    <div className="kpi-content">
                        <span className="kpi-label">Ratio de Liquidez</span>
                        <span className={`kpi-value ${liquidityRatio >= 1 ? 'positive' : 'negative'}`}>
                            {liquidityRatio.toFixed(2)}
                        </span>
                    </div>
                    <div className="kpi-formula">Caja / Pagos anuales</div>
                </div>

                <div className="kpi-card turnover">
                    <div className="kpi-icon">🔄</div>
                    <div className="kpi-content">
                        <span className="kpi-label">Rotación de Activos</span>
                        <span className="kpi-value">{assetTurnover.toFixed(2)}</span>
                    </div>
                    <div className="kpi-formula">Ventas / Inversión</div>
                </div>

                <div className="kpi-card profit">
                    <div className="kpi-icon">💰</div>
                    <div className="kpi-content">
                        <span className="kpi-label">Beneficio Neto</span>
                        <span className={`kpi-value ${plData.bn >= 0 ? 'positive' : 'negative'}`}>
                            €{plData.bn.toFixed(0)}
                        </span>
                    </div>
                    <div className="kpi-formula">Año 1</div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="charts-grid">
                {/* Annual Comparison */}
                <div className="chart-card">
                    <h3>Ingresos vs Gastos - Proyección 3 Años</h3>
                    <div className="chart-wrapper">
                        <Bar data={annualComparisonData} options={chartOptions} />
                    </div>
                    <div className="chart-note">
                        Crecimiento anual estimado: {growthRate}%
                    </div>
                </div>

                {/* P&L Metrics */}
                <div className="chart-card">
                    <h3>Métricas P&L - Proyección 3 Años</h3>
                    <div className="chart-wrapper">
                        <Bar data={plMetricsData} options={chartOptions} />
                    </div>
                </div>

                {/* Cash Flow */}
                <div className="chart-card full-width">
                    <h3>Flujo de Caja Mensual - Año 1</h3>
                    <div className="chart-wrapper wide">
                        <Line data={cashFlowData} options={chartOptions} />
                    </div>
                    <div className="chart-note">
                        Caja inicial: €{initialCash.toFixed(2)} | Caja fin de año: €{yearEndCash.toFixed(2)}
                    </div>
                </div>

                {/* Expense Distribution */}
                <div className="chart-card">
                    <h3>Distribución de Gastos Anuales</h3>
                    <div className="chart-wrapper doughnut">
                        <Doughnut data={expenseDistributionData} options={doughnutOptions} />
                    </div>
                </div>

                {/* P&L Summary Table */}
                <div className="chart-card">
                    <h3>Resumen P&L por Año</h3>
                    <div className="pl-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Métrica</th>
                                    <th>Año 1</th>
                                    <th>Año 2</th>
                                    <th>Año 3</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>MBE</td>
                                    <td>€{year1.mbe.toFixed(0)}</td>
                                    <td>€{year2.mbe.toFixed(0)}</td>
                                    <td>€{year3.mbe.toFixed(0)}</td>
                                </tr>
                                <tr>
                                    <td>BNE</td>
                                    <td>€{year1.bne.toFixed(0)}</td>
                                    <td>€{year2.bne.toFixed(0)}</td>
                                    <td>€{year3.bne.toFixed(0)}</td>
                                </tr>
                                <tr>
                                    <td>BAII</td>
                                    <td>€{year1.baii.toFixed(0)}</td>
                                    <td>€{year2.baii.toFixed(0)}</td>
                                    <td>€{year3.baii.toFixed(0)}</td>
                                </tr>
                                <tr>
                                    <td>BAI</td>
                                    <td>€{year1.bai.toFixed(0)}</td>
                                    <td>€{year2.bai.toFixed(0)}</td>
                                    <td>€{year3.bai.toFixed(0)}</td>
                                </tr>
                                <tr className="highlight">
                                    <td>BN</td>
                                    <td className={year1.bn >= 0 ? 'positive' : 'negative'}>€{year1.bn.toFixed(0)}</td>
                                    <td className={year2.bn >= 0 ? 'positive' : 'negative'}>€{year2.bn.toFixed(0)}</td>
                                    <td className={year3.bn >= 0 ? 'positive' : 'negative'}>€{year3.bn.toFixed(0)}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Reportes;
