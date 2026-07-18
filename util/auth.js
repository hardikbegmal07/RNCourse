import axios from "axios";

const apiKey = process.env.EXPO_PUBLIC_LOGIN_API_KEY;

export async function createUser(email, password) {
  const response = await axios.post(
    "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + apiKey,
    {
      email: email,
      password: password,
      returnSecureToken: true,
    },
  ); // by using (async, await) we make sure that this function overall returns a promise,
  // what will resolve once the request is done

  return response.data;
}
