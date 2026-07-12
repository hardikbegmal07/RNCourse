import { createContext, useReducer } from "react";

// const DUMMY_EXPENSES = [
//   {
//     id: "e1",
//     description: "A pair of shoes",
//     amount: 59.99,
//     date: new Date("2021-12-19"),
//   },
//   {
//     id: "e2",
//     description: "A pair of trousers",
//     amount: 89.29,
//     date: new Date("2022-01-05"),
//   },
//   {
//     id: "e3",
//     description: "Some bananas",
//     amount: 5.99,
//     date: new Date("2021-12-01"),
//   },
//   {
//     id: "e4",
//     description: "A book",
//     amount: 14.99,
//     date: new Date("2021-02-19"),
//   },
//   {
//     id: "e5",
//     description: "A book",
//     amount: 18.59,
//     date: new Date("2021-02-19"),
//   },
//   {
//     id: "e6",
//     description: "A pair of trousers",
//     amount: 89.29,
//     date: new Date("2022-01-05"),
//   },
//   {
//     id: "e7",
//     description: "Some bananas",
//     amount: 5.99,
//     date: new Date("2021-12-01"),
//   },
//   {
//     id: "e8",
//     description: "A book",
//     amount: 14.99,
//     date: new Date("2021-02-19"),
//   },
//   {
//     id: "e9",
//     description: "A book",
//     amount: 18.59,
//     date: new Date("2021-02-19"),
//   },
// ];

export const ExpensesContext = createContext({
  expenses: [],
  addExpense: ({ description, amount, date }) => {},
  setExpenses: (expenses) => {},
  deleteExpense: (id) => {},
  updateExpense: (id, { description, amount, date }) => {},
});

function expensesReducer(state, action) {
  switch (action.type) {
    case "ADD":
      // const id = new Date().toString() + Math.random().toString();
      return [action.payload, ...state]; // over here we are updating the state in an immutable way,
    // i.e we are creating a new state snapshot and replacing it with old state snapshot
    case "SET":
      const inverted = action.payload.reverse();
      return inverted;
    case "UPDATE":
      const updatableExpensesIndex = state.findIndex(
        (expense) => expense.id === action.payload.id,
      ); // this gives us the index of the item that needs to be updated, immutabily
      const updatableExpense = state[updatableExpensesIndex];
      const updatedItem = { ...updatableExpense, ...action.payload.data };
      const updatedExpenses = [...state];
      updatedExpenses[updatableExpensesIndex] = updatedItem;
      return updatedExpenses;
    case "DELETE":
      return state.filter((expense) => expense.id !== action.payload);
    default:
      return state;
  }
} // it is a regular JS function, which receives param "currentState": state and "actionObject": action automatically, these are provided by react
// dispatches the action, based on type of action ...

function ExpensesContextProvider({ children }) {
  const [expensesState, dispatch] = useReducer(expensesReducer, []); // state which is managed by expensesReducer function is now used over here
  // second element over here is a dispatch fn, which we execute to dispatch a new action to the reducer fn, which is then used to manipulate the state
  // which is used to get a new state

  function addExpense(expenseData) {
    dispatch({ type: "ADD", payload: expenseData });
  }

  function setExpenses(expenses) {
    dispatch({ type: "SET", payload: expenses });
  }

  function deleteExpense(id) {
    dispatch({ type: "DELETE", payload: id });
  }

  function updateExpense(id, expenseData) {
    dispatch({ type: "UPDATE", payload: { id: id, data: expenseData } });
  }

  const value = {
    expenses: expensesState,
    addExpense: addExpense,
    setExpenses: setExpenses,
    deleteExpense: deleteExpense,
    updateExpense: updateExpense,
  };

  return (
    <ExpensesContext.Provider value={value}>
      {children}
    </ExpensesContext.Provider>
  );
}

export default ExpensesContextProvider;
