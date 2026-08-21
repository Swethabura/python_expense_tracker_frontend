import { useEffect, useState } from "react";

import {
  createExpense,
  deleteExpense,
  getExpenses,
  updateExpense,
} from "./api/expenseApi";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

import type { CreateExpense, Expense } from "./types/expense";

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const LIMIT = 5;

  useEffect(() => {
  const loadExpenses = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getExpenses(page, LIMIT);

      setExpenses(data.items);
      setTotalPages(data.total_pages);
    } catch (error) {
      console.error(error);
      setError("Failed to load expenses.");
    } finally {
      setLoading(false);
    }
  };

  loadExpenses();
}, [page]);

  const handleSubmit = async (data: CreateExpense) => {
    try {
      setError("");

      if (editingExpense) {
        const updatedExpense = await updateExpense(editingExpense.id, data);

        setExpenses((current) =>
          current.map((expense) =>
            expense.id === updatedExpense.id ? updatedExpense : expense,
          ),
        );

        setEditingExpense(null);
      } else {
        const newExpense = await createExpense(data);

        setExpenses((current) => [...current, newExpense]);
      }
    } catch (error) {
      console.error(error);
      setError("Failed to save expense.");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setError("");

      await deleteExpense(id);

      setExpenses((current) => current.filter((expense) => expense.id !== id));

      if (editingExpense?.id === id) {
        setEditingExpense(null);
      }
    } catch (error) {
      console.error(error);
      setError("Failed to delete expense.");
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <p className="eyebrow">PERSONAL FINANCE</p>

        <h1>Expense Tracker</h1>

        <p>Keep track of your spending in one simple place.</p>
      </header>

      <main>
        {error && <div className="error-message">{error}</div>}

        <section className="form-section">
          <h2>{editingExpense ? "Edit Expense" : "Add Expense"}</h2>

          <ExpenseForm
            editingExpense={editingExpense}
            onSubmit={handleSubmit}
            onCancel={() => setEditingExpense(null)}
          />
        </section>

        <section className="expenses-section">
          <div className="section-header">
            <div>
              <h2>Your Expenses</h2>

              <p className="mb-4">
                {expenses.length}{" "}
                {expenses.length === 1 ? "expense" : "expenses"}
              </p>
            </div>
          </div>

          {loading ? (
            <div className="loading">Loading expenses...</div>
          ) : (
            <ExpenseList
  expenses={expenses}
  onEdit={setEditingExpense}
  onDelete={handleDelete}
  page={page}
  totalPages={totalPages}
  onPageChange={setPage}
/>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
