export type Expense = {
  id: number;
  title: string;
  amount: number;
  category: string;
  completed: boolean;
};

export type CreateExpense = {
  title: string;
  amount: number;
  category: string;
};

export type UpdateExpense = {
  title: string;
  amount: number;
  category: string;
};

export type ExpenseResponse = {
  items: Expense[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
};