import type {
  CreateExpense,
  Expense,
  ExpenseResponse,
  UpdateExpense,
} from "../types/expense";

const API_URL = import.meta.env.VITE_API_URL;

export const getExpenses = async (
  page: number,
  limit: number = 5,
): Promise<ExpenseResponse> => {
  const response = await fetch(
    `${API_URL}/expenses?page=${page}&limit=${limit}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch expenses");
  }

  return response.json();
};

export const createExpense = async (
  data: CreateExpense,
): Promise<Expense> => {
  const response = await fetch(`${API_URL}/expenses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create expense");
  }

  return response.json();
};

export const getExpenseById = async (
  id: number,
): Promise<Expense> => {
  const response = await fetch(`${API_URL}/expenses/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch expense");
  }

  return response.json();
};

export const updateExpense = async (
  id: number,
  data: UpdateExpense,
): Promise<Expense> => {
  const response = await fetch(`${API_URL}/expenses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update expense");
  }

  return response.json();
};

export const deleteExpense = async (id: number): Promise<void> => {
  const response = await fetch(`${API_URL}/expenses/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete expense");
  }
};