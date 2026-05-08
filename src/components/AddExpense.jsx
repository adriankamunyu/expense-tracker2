import { useState } from 'react'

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

export default AddExpenseForm;