import type { Expense } from "../types/expense";

type ExpenseListProps = {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: number) => void;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function ExpenseList({
  expenses,
  onEdit,
  onDelete,
  page,
  totalPages,
  onPageChange,
}: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <h3>No expenses yet</h3>
        <p>Add your first expense above.</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <div className="expense-card" key={expense.id}>
          <div className="expense-info">
            <div>
              <h3>{expense.title}</h3>
              <span className="category">
                {expense.category}
              </span>
            </div>

            <strong>₹{expense.amount.toFixed(2)}</strong>
          </div>

          <div className="expense-actions">
            <button
              className="edit-button"
              onClick={() => onEdit(expense)}
            >
              Edit
            </button>

            <button
              className="delete-button"
              onClick={() => onDelete(expense.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      <div className="pagination">
  <button
    disabled={page === 1}
    onClick={() => onPageChange(page - 1)}
  >
    Previous
  </button>

  <span>
    Page {page} of {totalPages}
  </span>

  <button
    disabled={page === totalPages}
    onClick={() => onPageChange(page + 1)}
  >
    Next
  </button>
</div>
    </div>
  );
}

export default ExpenseList;