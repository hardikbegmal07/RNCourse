// we will create a slice, that is the redux toolkit feature, for defining
// some state, some data and some actions that should be able to change that data.
import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    ids: [],
  },
  reducers: {
    addFavorite: (state, action) => {
      state.ids.push(action.payload.id); // we have a second parameter as a action parameter,
      // which can hold an extra payload, which we can pass along when invoking this method later
      // action is the param provided by the redux
    }, // every method we define over here, will automatically gets latest state as an input
    removeFavorite: (state, action) => {
      state.ids.splice(state.ids.indexOf(action.payload.id), 1); // here 1 represents, the no. of items that we want to remove
    },
  }, // reducers are the functions that are used to change our state
});

export const addFavorite = favoritesSlice.actions.addFavorite;
export const removeFavorite = favoritesSlice.actions.removeFavorite;
export default favoritesSlice.reducer; // this is an internal thing but it will be
// then linked to the store reduced later
