import axios from "axios";

const BACKEND_URL =
  "https://react-native-course-3159d-default-rtdb.firebaseio.com";

export async function storeExpense(expenseData) {
  const response = await axios.post(
    BACKEND_URL + "/expenses.json",
    expenseData,
  );
  // .json part is firebase specific, has nothing to do with react native or react or anything like this
  // firebase want us to specify .json in the end, sot that it can know
  // that we are targetting a particular node (expenses) in this case
  const id = response.data.name;
  return id;
} // we will create HTTP request and will send it to firebase

export async function fetchExpenses() {
  const response = await axios.get(BACKEND_URL + "/expenses.json");

  const expenses = [];

  // console.log(response.data);
  for (const key in response.data) {
    const expenseObj = {
      id: key,
      amount: response.data[key].amount,
      date: new Date(response.data[key].date),
      description: response.data[key].description,
    };
    expenses.push(expenseObj);
  }

  return expenses;
}

// .get() and .post() return promises
// (promise, is a object that will eventually give me access to some other data)
// .get() will give us the access to the data frtched from backend

export function updateExpense(id, expenseData) {
  return axios.put(BACKEND_URL + `/expenses/${id}.json`, expenseData);
  // we are not going to do anything with the response over here, that is
  // why we are just going to return it and remove async
  // over here we data expenseData with amount, date and desc only, it should not contain id
}

export function deleteExpense(id) {
  return axios.delete(BACKEND_URL + `/expenses/${id}.json`);
}
