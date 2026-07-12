import { useContext, useEffect } from "react";

import ExpensesOutput from "../../components/expensesOutput/ExpensesOutput";
import { ExpensesContext } from "../../store/context/expenses-context";
import { getDateMinusDays } from "../../util/date";
import { fetchExpenses } from "../../util/http";

function RecentExpense() {
  const expensesCtx = useContext(ExpensesContext);

  useEffect(() => {
    async function getExpenses() {
      const expenses = await fetchExpenses();
      // setFetchedExpenses(expenses);
      expensesCtx.setExpenses(expenses);
    }

    getExpenses();
  }, []);
  // the effect function itself should not return a promise, and if we would turn it into async function,
  // it would return a promise, because adding async infront of a function,
  // enforces, ensure that the function returns a promise.
  // that is why in the above code we have implemented a async function rather than converting it to async functino

  const recentExpenses = expensesCtx.expenses.filter((expense) => {
    const today = new Date();
    const date7DaysAgo = getDateMinusDays(today, 7);

    return expense.date > date7DaysAgo;
  });

  return (
    <ExpensesOutput
      expenses={recentExpenses}
      expensesPeriod="Last 7 days"
      fallbackText="No expenses registered for the last 7 days."
    />
  );
}

export default RecentExpense;
