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
        <p>No matching expenses found.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <h2 className="section-title font-bold">Expense History</h2>
      <table className="size-100">
        <thead className="text-white bg-black border rounded-xs p-1 justify-between">
          <tr className = "justify-around">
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

export default ExpenseTable;