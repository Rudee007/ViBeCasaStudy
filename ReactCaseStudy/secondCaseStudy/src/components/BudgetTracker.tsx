import React, { useReducer } from "react";

type Currency = "USD" | "EUR" | "GBP";

interface IncomeEntry {
  id: string;
  amount: number;
  currency: Currency;
}

interface ExpenseEntry {
  id: string;
  amount: number;
  currency: Currency;
}

interface BudgetState {
  readonly incomes: ReadonlyArray<IncomeEntry>;
  readonly expenses: ReadonlyArray<ExpenseEntry>;
}

type BudgetAction =
  | { type: "addIncome"; payload: IncomeEntry }
  | { type: "addExpense"; payload: ExpenseEntry };

interface BudgetTrackerProps {
  rates: Record<Currency, number>;
  baseCurrency: Currency;
}

function budgetReducer(
  state: BudgetState,
  action: BudgetAction
): BudgetState {
  switch (action.type) {
    case "addIncome":
      return {
        ...state,
        incomes: [...state.incomes, action.payload],
      };

    case "addExpense":
      return {
        ...state,
        expenses: [...state.expenses, action.payload],
      };

    default:
      return state;
  }
}

const initialState: BudgetState = {
  incomes: [],
  expenses: [],
};

const BudgetTracker: React.FC<BudgetTrackerProps> = ({
  rates,
  baseCurrency,
}) => {
  const [state, dispatch] = useReducer(budgetReducer, initialState);

  const convert = (amount: number, currency: Currency) => {
    return amount * rates[currency];
  };

  const totalIncome = state.incomes.reduce(
    (sum, item) => sum + convert(item.amount, item.currency),
    0
  );

  const totalExpense = state.expenses.reduce(
    (sum, item) => sum + convert(item.amount, item.currency),
    0
  );

  const netBalance = totalIncome - totalExpense;

  return (
    <div>
      <h2>Budget Tracker ({baseCurrency})</h2>

      <button
        onClick={() =>
          dispatch({
            type: "addIncome",
            payload: {
              id: "inc1",
              amount: 100,
              currency: "USD",
            },
          })
        }
      >
        Add Income
      </button>

      <button
        onClick={() =>
          dispatch({
            type: "addExpense",
            payload: {
              id: "exp1",
              amount: 50,
              currency: "EUR",
            },
          })
        }
      >
        Add Expense
      </button>

      <p>Total Income: {totalIncome.toFixed(2)}</p>
      <p>Total Expense: {totalExpense.toFixed(2)}</p>
      <h3>Net Balance: {netBalance.toFixed(2)} {baseCurrency}</h3>
    </div>
  );
};

export default BudgetTracker;
