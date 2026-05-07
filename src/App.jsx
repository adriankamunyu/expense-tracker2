import { useState } from 'react'

const App = () => {
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      expense: 'Ugali Matumbo',
      description: "Wednesday's Lunch",
      amount: 12.50,
      date: '2025-04-02',
    },
    {
      id: 2,
      expense: 'KPLC tokens',
      description: 'power tokens',
      amount: 20.00,
      date: '2025-04-01',
    },
    {
      id: 3,
      expense: 'Buy shoes',
      description: 'Add to my shoe collection',
      amount: 65.00,
      date: '2025-03-30',
    },
    {
      id: 4,
      expense: 'Buy book',
      description: 'add to my book collection',
      amount: 30.00,
      date: '2025-04-03',
    },
    {
      id: 5,
      expense: 'Pay Loan',
      description: 'bank loan repayment',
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

const AddExpenseForm = ({ onAddExpense }) => {
  const [formData, setFormData] = useState({
    expense: '',
    description: '',
    amount: '',
    date: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.expense.trim()) newErrors.expense = 'Expense name is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be a positive number';
    }
    if (!formData.date) newErrors.date = 'Date is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const newExpense = {
      id: Date.now(),
      expense: formData.expense.trim(),
      description: formData.description.trim(),
      amount: parseFloat(formData.amount),
      date: formData.date,
    };
    onAddExpense(newExpense);
    setFormData({ expense: '', description: '', amount: '', date: '' });
  };

  return (
    <div className="rounded-xl border-2 w-xs p-2.5">
      <h2 className="font-bold">Add Expense</h2>
      <p className="form-subtitle">Enter your expense details below</p>
      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-row">
          <div className="form-group">
            <input
              type="text"
              id="expense"
              name="expense"
              placeholder="Enter Expense Name"
              value={formData.expense}
              onChange={handleChange}
              className={`border-2 rounded-xl p-0.5 text-1 m-2 ${errors.expense ? 'error-input' : ''}`}
            />
            {errors.expense && <span className="error-text">{errors.expense}</span>}
          </div>
          <div className="form-group">
            <input
              type="text"
              id="description"
              name="description"
              placeholder="Enter Expense description"
              value={formData.description}
              onChange={handleChange}
              className={`border-2 rounded-xl p-0.5 text-1 m-2 ${errors.description ? 'error-input' : ''}`}
            />
            {errors.description && <span className="error-text">{errors.description}</span>}
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <input
              type="number"
              id="amount"
              name="amount"
              step="0.01"
              placeholder="Enter amount"
              value={formData.amount}
              onChange={handleChange}
              className={`border-2 rounded-xl p-0.5 text-1 m-2 ${errors.amount ? 'error-input' : ''}`}
            />
            {errors.amount && <span className="error-text">{errors.amount}</span>}
          </div>
          <div className="form-group">
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={`border-2 rounded-xl p-0.5 text-1 m-2 ${errors.date ? 'error-input' : ''}`}
            />
            {errors.date && <span className="error-text">{errors.date}</span>}
          </div>
        </div>
        <button type="submit" className="rounded-2xl text-white bg-black p-2">Submit</button>
      </form>
    </div>
  );
};

const ExpenseTable = ({ expenses, onDeleteExpense, sortConfig, requestSort }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <p>No matching expenses found. Try a different search or add a new expense ✨</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <h2 className="section-title">Expense History</h2>
      <table className="">
        <thead className="text-white bg-black border rounded-xs">
          <tr>
            <th>Expense</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td data-label="Expense">{expense.expense}</td>
              <td data-label="Description">{expense.description}</td>
              <td data-label="Amount" className="amount-cell">
                ${expense.amount.toFixed(2)}
              </td>
              <td data-label="Date">{formatDate(expense.date)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;