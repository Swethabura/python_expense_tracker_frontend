import { useEffect, useState } from "react";
import type { CreateExpense, Expense } from "../types/expense";

type ExpenseFormProps = {
  editingExpense: Expense | null;
  onSubmit: (data: CreateExpense) => void;
  onCancel: () => void;
};

function ExpenseForm({
  editingExpense,
  onSubmit,
  onCancel,
}: ExpenseFormProps) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(String(editingExpense.amount));
      setCategory(editingExpense.category);
    } else {
      setTitle("");
      setAmount("");
      setCategory("");
    }
  }, [editingExpense]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !amount || !category.trim()) {
      return;
    }

    onSubmit({
      title: title.trim(),
      amount: Number(amount),
      category: category.trim(),
    });

    if (!editingExpense) {
      setTitle("");
      setAmount("");
      setCategory("");
    }
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title</label>

        <input
          id="title"
          type="text"
          placeholder="e.g. Lunch"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="amount">Amount</label>

        <input
          id="amount"
          type="number"
          min="0"
          step="0.01"
          placeholder="e.g. 250"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>

        <input
          id="category"
          type="text"
          placeholder="e.g. Food"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="primary-button">
          {editingExpense ? "Update Expense" : "Add Expense"}
        </button>

        {editingExpense && (
          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ExpenseForm;