import { useState } from 'react'
import AddExpenseForm from './components/AddExpense'
import ExpenseTable from './components/SearchExpense'
import { Route, Routes, Link } from 'react-router-dom';

const App = () => {
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      expense: 'Smocha',
      description: "Snack",
      amount: 12.50,
      date: '2025-04-02',
    },
    {
      id: 2,
      expense: 'KPLC tokens',
      description: 'Power tokens',
      amount: 20.00,
      date: '2025-04-01',
    },
    {
      id: 3,
      expense: 'Buy shoes',
      description: 'Add to shoe collection',
      amount: 65.00,
      date: '2025-03-30',
    },
    {
      id: 4,
      expense: 'Buy book',
      description: 'Add to book collection',
      amount: 30.00,
      date: '2025-04-03',
    },
    {
      id: 5,
      expense: 'Pay Loan',
      description: 'Bank loan repayment',
      amount: 500.00,
      date: '2025-04-01',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const addExpense = (newExpense) => {
    setExpenses([newExpense, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getFilteredAndSortedExpenses = () => {
    let filtered = expenses;
    if (searchTerm.trim() !== '') {
      const lowerTerm = searchTerm.toLowerCase();
      filtered = expenses.filter(
        (exp) =>
          exp.expense.toLowerCase().includes(lowerTerm) ||
          exp.description.toLowerCase().includes(lowerTerm)
      );
    }
    if (sortConfig.key !== null) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.key].toLowerCase();
        let bValue = b[sortConfig.key].toLowerCase();
        if (sortConfig.direction === 'asc') {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });
    }
    return filtered;
  };

  const displayedExpenses = getFilteredAndSortedExpenses();
  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="p-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>

      {/* LEFT side — Title + Form + Total */}
      <div className="tracker-card">
        <h1 className="text-4xl font-bold">Expense Tracker</h1>
        <p>Start taking control of your finances and life. Record, catalyze and analyze your spending.</p>
        <AddExpenseForm onAddExpense={addExpense} />
        <div className="total-badge">
          Total Expenses: <span className="total-amount">${totalAmount.toFixed(2)}</span>
        </div>
      </div>

      {/* RIGHT side — Search + Table */}
      <div>
        <div className="search-section">
          <input
            type="text"
            placeholder="Search expenses"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border-2 rounded-3xl p-2 mt-0.5"
          />
        </div>
        <ExpenseTable
          expenses={displayedExpenses}
          onDeleteExpense={deleteExpense}
          sortConfig={sortConfig}
          requestSort={requestSort}
        />
      </div>

    </div>
  );
};

export default App;