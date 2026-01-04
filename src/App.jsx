import { useState } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

function App() {
  // State for business plan sections
  const [mission, setMission] = useState('');
  const [vision, setVision] = useState('');
  const [valueProposition, setValueProposition] = useState('');
  
  // State for income items
  const [incomes, setIncomes] = useState([
    { id: 1, label: '', amount: '' }
  ]);
  
  // State for expense items
  const [expenses, setExpenses] = useState([
    { id: 1, label: '', amount: '' }
  ]);
  
  // State for marketing strategy
  const [marketingStrategy, setMarketingStrategy] = useState('');
  const [marketingCost, setMarketingCost] = useState('');

  // Add new income item
  const addIncome = () => {
    setIncomes([...incomes, { id: Date.now(), label: '', amount: '' }]);
  };

  // Remove income item
  const removeIncome = (id) => {
    if (incomes.length > 1) {
      setIncomes(incomes.filter(item => item.id !== id));
    }
  };

  // Update income item
  const updateIncome = (id, field, value) => {
    setIncomes(incomes.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  // Add new expense item
  const addExpense = () => {
    setExpenses([...expenses, { id: Date.now(), label: '', amount: '' }]);
  };

  // Remove expense item
  const removeExpense = (id) => {
    if (expenses.length > 1) {
      setExpenses(expenses.filter(item => item.id !== id));
    }
  };

  // Update expense item
  const updateExpense = (id, field, value) => {
    setExpenses(expenses.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  // Validate numeric input
  const validateNumericInput = (value) => {
    // Allow empty string, numbers, and decimal points
    return value === '' || /^\d*\.?\d*$/.test(value);
  };

  // Calculate totals
  const calculateTotalIncome = () => {
    return incomes.reduce((sum, item) => {
      const amount = parseFloat(item.amount) || 0;
      return sum + amount;
    }, 0);
  };

  const calculateTotalExpenses = () => {
    const expensesSum = expenses.reduce((sum, item) => {
      const amount = parseFloat(item.amount) || 0;
      return sum + amount;
    }, 0);
    const marketing = parseFloat(marketingCost) || 0;
    return expensesSum + marketing;
  };

  const calculateProfit = () => {
    return calculateTotalIncome() - calculateTotalExpenses();
  };

  // Export to PDF
  const exportToPDF = () => {
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(20);
    doc.setTextColor(102, 126, 234);
    doc.text('Business Plan - MVP', 20, 20);
    
    // Mission, Vision, Value Proposition
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    let yPos = 35;
    
    if (mission) {
      doc.setFont(undefined, 'bold');
      doc.text('Misión:', 20, yPos);
      doc.setFont(undefined, 'normal');
      const missionLines = doc.splitTextToSize(mission, 170);
      doc.text(missionLines, 20, yPos + 7);
      yPos += 7 + (missionLines.length * 7) + 5;
    }
    
    if (vision) {
      doc.setFont(undefined, 'bold');
      doc.text('Visión:', 20, yPos);
      doc.setFont(undefined, 'normal');
      const visionLines = doc.splitTextToSize(vision, 170);
      doc.text(visionLines, 20, yPos + 7);
      yPos += 7 + (visionLines.length * 7) + 5;
    }
    
    if (valueProposition) {
      doc.setFont(undefined, 'bold');
      doc.text('Propuesta de Valor:', 20, yPos);
      doc.setFont(undefined, 'normal');
      const valueLines = doc.splitTextToSize(valueProposition, 170);
      doc.text(valueLines, 20, yPos + 7);
      yPos += 7 + (valueLines.length * 7) + 10;
    }
    
    // Income table
    const incomeData = incomes
      .filter(item => item.label || item.amount)
      .map(item => [item.label || '-', `€${parseFloat(item.amount || 0).toFixed(2)}`]);
    
    if (incomeData.length > 0) {
      doc.autoTable({
        startY: yPos,
        head: [['Ingresos', 'Cantidad']],
        body: incomeData,
        foot: [['Total Ingresos', `€${calculateTotalIncome().toFixed(2)}`]],
        theme: 'striped',
        headStyles: { fillColor: [102, 126, 234] },
        footStyles: { fillColor: [102, 126, 234], fontStyle: 'bold' }
      });
      yPos = doc.lastAutoTable.finalY + 10;
    }
    
    // Expense table
    const expenseData = expenses
      .filter(item => item.label || item.amount)
      .map(item => [item.label || '-', `€${parseFloat(item.amount || 0).toFixed(2)}`]);
    
    if (marketingCost) {
      expenseData.push(['Marketing', `€${parseFloat(marketingCost).toFixed(2)}`]);
    }
    
    if (expenseData.length > 0) {
      doc.autoTable({
        startY: yPos,
        head: [['Gastos', 'Cantidad']],
        body: expenseData,
        foot: [['Total Gastos', `€${calculateTotalExpenses().toFixed(2)}`]],
        theme: 'striped',
        headStyles: { fillColor: [245, 87, 108] },
        footStyles: { fillColor: [245, 87, 108], fontStyle: 'bold' }
      });
      yPos = doc.lastAutoTable.finalY + 10;
    }
    
    // Profit/Loss
    const profit = calculateProfit();
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(profit >= 0 ? 0 : 200, profit >= 0 ? 150 : 0, 0);
    doc.text(`Beneficio/Pérdida: €${profit.toFixed(2)}`, 20, yPos);
    
    // Marketing Strategy
    if (marketingStrategy) {
      yPos += 10;
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont(undefined, 'bold');
      doc.text('Estrategia de Marketing:', 20, yPos);
      doc.setFont(undefined, 'normal');
      const strategyLines = doc.splitTextToSize(marketingStrategy, 170);
      doc.text(strategyLines, 20, yPos + 7);
    }
    
    doc.save('business-plan-mvp.pdf');
  };

  // Export to CSV
  const exportToCSV = () => {
    let csv = 'Tipo,Categoría,Cantidad\n';
    
    // Add incomes
    incomes.forEach(item => {
      if (item.label || item.amount) {
        csv += `Ingreso,"${item.label}",${item.amount || 0}\n`;
      }
    });
    
    // Add expenses
    expenses.forEach(item => {
      if (item.label || item.amount) {
        csv += `Gasto,"${item.label}",${item.amount || 0}\n`;
      }
    });
    
    // Add marketing
    if (marketingCost) {
      csv += `Gasto,"Marketing",${marketingCost}\n`;
    }
    
    // Add totals
    csv += `\nTotal Ingresos,,${calculateTotalIncome()}\n`;
    csv += `Total Gastos,,${calculateTotalExpenses()}\n`;
    csv += `Beneficio/Pérdida,,${calculateProfit()}\n`;
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'business-plan-mvp.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Export to Markdown
  const exportToMarkdown = () => {
    let md = '# Business Plan - MVP\n\n';
    
    if (mission) {
      md += '## Misión\n\n';
      md += mission + '\n\n';
    }
    
    if (vision) {
      md += '## Visión\n\n';
      md += vision + '\n\n';
    }
    
    if (valueProposition) {
      md += '## Propuesta de Valor\n\n';
      md += valueProposition + '\n\n';
    }
    
    md += '## Análisis Financiero\n\n';
    
    md += '### Ingresos\n\n';
    md += '| Categoría | Cantidad |\n';
    md += '|-----------|----------|\n';
    incomes.forEach(item => {
      if (item.label || item.amount) {
        md += `| ${item.label || '-'} | €${parseFloat(item.amount || 0).toFixed(2)} |\n`;
      }
    });
    md += `| **Total** | **€${calculateTotalIncome().toFixed(2)}** |\n\n`;
    
    md += '### Gastos\n\n';
    md += '| Categoría | Cantidad |\n';
    md += '|-----------|----------|\n';
    expenses.forEach(item => {
      if (item.label || item.amount) {
        md += `| ${item.label || '-'} | €${parseFloat(item.amount || 0).toFixed(2)} |\n`;
      }
    });
    if (marketingCost) {
      md += `| Marketing | €${parseFloat(marketingCost).toFixed(2)} |\n`;
    }
    md += `| **Total** | **€${calculateTotalExpenses().toFixed(2)}** |\n\n`;
    
    const profit = calculateProfit();
    md += '### Resumen\n\n';
    md += `- **Total Ingresos:** €${calculateTotalIncome().toFixed(2)}\n`;
    md += `- **Total Gastos:** €${calculateTotalExpenses().toFixed(2)}\n`;
    md += `- **Beneficio/Pérdida:** €${profit.toFixed(2)} ${profit >= 0 ? '✅' : '⚠️'}\n\n`;
    
    if (marketingStrategy) {
      md += '## Estrategia de Marketing\n\n';
      md += marketingStrategy + '\n';
    }
    
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'business-plan-mvp.md';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="container">
      <header className="mb-xl">
        <h1>Business Plan MVP</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
          Crea tu plan de negocio enfocado en el Mínimo Producto Viable
        </p>
      </header>

      <div className="grid gap-lg">
        {/* Mission, Vision, Value Proposition */}
        <section className="glass-card fade-in">
          <h2>Fundamentos del Negocio</h2>
          
          <div className="mb-lg">
            <label htmlFor="mission">Misión</label>
            <textarea
              id="mission"
              value={mission}
              onChange={(e) => setMission(e.target.value)}
              placeholder="¿Cuál es el propósito de tu negocio?"
            />
          </div>

          <div className="mb-lg">
            <label htmlFor="vision">Visión</label>
            <textarea
              id="vision"
              value={vision}
              onChange={(e) => setVision(e.target.value)}
              placeholder="¿Hacia dónde quieres llevar tu negocio?"
            />
          </div>

          <div>
            <label htmlFor="value">Propuesta de Valor</label>
            <textarea
              id="value"
              value={valueProposition}
              onChange={(e) => setValueProposition(e.target.value)}
              placeholder="¿Qué valor aporta tu MVP al público objetivo?"
            />
          </div>
        </section>

        {/* Income Section */}
        <section className="glass-card slide-in">
          <div className="flex-between mb-lg">
            <h2 style={{ marginBottom: 0 }}>Ingresos</h2>
            <button onClick={addIncome} className="btn-success btn-small">
              + Añadir Ingreso
            </button>
          </div>

          {incomes.map((income, index) => (
            <div key={income.id} className="flex gap-md mb-md">
              <div style={{ flex: 2 }}>
                <label htmlFor={`income-label-${income.id}`}>Categoría</label>
                <input
                  id={`income-label-${income.id}`}
                  type="text"
                  value={income.label}
                  onChange={(e) => updateIncome(income.id, 'label', e.target.value)}
                  placeholder="Ej: Ventas de producto"
                />
              </div>
              <div style={{ flex: 1 }}>
                <label htmlFor={`income-amount-${income.id}`}>Cantidad (€)</label>
                <input
                  id={`income-amount-${income.id}`}
                  type="text"
                  value={income.amount}
                  onChange={(e) => {
                    if (validateNumericInput(e.target.value)) {
                      updateIncome(income.id, 'amount', e.target.value);
                    }
                  }}
                  placeholder="0.00"
                />
              </div>
              <div style={{ alignSelf: 'flex-end' }}>
                <button
                  onClick={() => removeIncome(income.id)}
                  className="btn-danger btn-small"
                  disabled={incomes.length === 1}
                  style={{ opacity: incomes.length === 1 ? 0.5 : 1 }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}

          <div className="glass-card" style={{ background: 'rgba(79, 172, 254, 0.1)', marginTop: 'var(--spacing-lg)' }}>
            <h3 style={{ color: 'var(--accent-blue)' }}>
              Total Ingresos: €{calculateTotalIncome().toFixed(2)}
            </h3>
          </div>
        </section>

        {/* Expense Section */}
        <section className="glass-card slide-in">
          <div className="flex-between mb-lg">
            <h2 style={{ marginBottom: 0 }}>Gastos</h2>
            <button onClick={addExpense} className="btn-success btn-small">
              + Añadir Gasto
            </button>
          </div>

          {expenses.map((expense, index) => (
            <div key={expense.id} className="flex gap-md mb-md">
              <div style={{ flex: 2 }}>
                <label htmlFor={`expense-label-${expense.id}`}>Categoría</label>
                <input
                  id={`expense-label-${expense.id}`}
                  type="text"
                  value={expense.label}
                  onChange={(e) => updateExpense(expense.id, 'label', e.target.value)}
                  placeholder="Ej: Desarrollo, Hosting"
                />
              </div>
              <div style={{ flex: 1 }}>
                <label htmlFor={`expense-amount-${expense.id}`}>Cantidad (€)</label>
                <input
                  id={`expense-amount-${expense.id}`}
                  type="text"
                  value={expense.amount}
                  onChange={(e) => {
                    if (validateNumericInput(e.target.value)) {
                      updateExpense(expense.id, 'amount', e.target.value);
                    }
                  }}
                  placeholder="0.00"
                />
              </div>
              <div style={{ alignSelf: 'flex-end' }}>
                <button
                  onClick={() => removeExpense(expense.id)}
                  className="btn-danger btn-small"
                  disabled={expenses.length === 1}
                  style={{ opacity: expenses.length === 1 ? 0.5 : 1 }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}

          <div className="glass-card" style={{ background: 'rgba(245, 87, 108, 0.1)', marginTop: 'var(--spacing-lg)' }}>
            <h3 style={{ color: 'var(--error-red)' }}>
              Total Gastos: €{calculateTotalExpenses().toFixed(2)}
            </h3>
          </div>
        </section>

        {/* Marketing Strategy */}
        <section className="glass-card fade-in">
          <h2>Estrategia de Marketing</h2>
          
          <div className="mb-lg">
            <label htmlFor="marketing-strategy">Descripción</label>
            <textarea
              id="marketing-strategy"
              value={marketingStrategy}
              onChange={(e) => setMarketingStrategy(e.target.value)}
              placeholder="Describe tu estrategia de marketing..."
              style={{ minHeight: '120px' }}
            />
          </div>

          <div>
            <label htmlFor="marketing-cost">Presupuesto de Marketing (€)</label>
            <input
              id="marketing-cost"
              type="text"
              value={marketingCost}
              onChange={(e) => {
                if (validateNumericInput(e.target.value)) {
                  setMarketingCost(e.target.value);
                }
              }}
              placeholder="0.00"
            />
          </div>
        </section>

        {/* Summary */}
        <section className="glass-card" style={{ 
          background: calculateProfit() >= 0 
            ? 'rgba(79, 172, 254, 0.15)' 
            : 'rgba(245, 87, 108, 0.15)',
          borderColor: calculateProfit() >= 0 
            ? 'rgba(79, 172, 254, 0.3)' 
            : 'rgba(245, 87, 108, 0.3)'
        }}>
          <h2>Resumen Financiero</h2>
          
          <div className="grid grid-2 gap-lg">
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xs)' }}>
                Total Ingresos
              </p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-blue)' }}>
                €{calculateTotalIncome().toFixed(2)}
              </p>
            </div>
            
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xs)' }}>
                Total Gastos
              </p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--error-red)' }}>
                €{calculateTotalExpenses().toFixed(2)}
              </p>
            </div>
          </div>

          <div style={{ 
            marginTop: 'var(--spacing-lg)', 
            padding: 'var(--spacing-lg)',
            background: 'rgba(0, 0, 0, 0.2)',
            borderRadius: 'var(--radius-md)'
          }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xs)' }}>
              Beneficio / Pérdida
            </p>
            <p style={{ 
              fontSize: '2rem', 
              fontWeight: 800,
              color: calculateProfit() >= 0 ? 'var(--success-green)' : 'var(--error-red)'
            }}>
              {calculateProfit() >= 0 ? '+' : ''}€{calculateProfit().toFixed(2)}
            </p>
            <p style={{ 
              fontSize: '0.875rem', 
              color: 'var(--text-muted)',
              marginTop: 'var(--spacing-xs)'
            }}>
              Fórmula: Ingresos - Gastos = {calculateTotalIncome().toFixed(2)} - {calculateTotalExpenses().toFixed(2)}
            </p>
          </div>
        </section>

        {/* Export Buttons */}
        <section className="glass-card">
          <h2>Exportar Business Plan</h2>
          <div className="flex gap-md" style={{ flexWrap: 'wrap' }}>
            <button onClick={exportToPDF} className="btn-primary">
              📄 Exportar a PDF
            </button>
            <button onClick={exportToCSV} className="btn-secondary">
              📊 Exportar a CSV
            </button>
            <button onClick={exportToMarkdown} className="btn-secondary">
              📝 Exportar a Markdown
            </button>
          </div>
        </section>
      </div>

      <footer style={{ 
        textAlign: 'center', 
        marginTop: 'var(--spacing-2xl)',
        padding: 'var(--spacing-xl)',
        color: 'var(--text-muted)',
        fontSize: '0.875rem'
      }}>
        <p>Business Plan MVP Builder - Creado con React + Vite</p>
      </footer>
    </div>
  );
}

export default App;
