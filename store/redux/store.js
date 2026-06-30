import { configureStore } from "@reduxjs/toolkit";

import favoritesReducer from "./favorites";

export const store = configureStore({
  reducer: {
    favoriteMeals: favoritesReducer,
  }, // we are adding reducer key, which holds an empty object for the moment
  // reducers are different slices of state, so of data and
  // the actions that can change that data used by redux to then construct an overall store
  // of data and actions
});
