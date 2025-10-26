
export enum Category {
  Groceries = "Groceries",
  Dining = "Dining Out",
  Transport = "Transport",
  Utilities = "Utilities",
  Health = "Health",
  Entertainment = "Entertainment",
  Shopping = "Shopping",
  Other = "Other",
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string; // YYYY-MM-DD
  category: Category;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
}

export interface CategorizationResult {
  category: Category;
  merchant: string;
  confidence: number;
}

export type Budget = {
  [key in Category]?: number;
};
