import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import moviesReducer from "../features/movies/moviesSlice";
import searchReducer from "../features/search/searchSlice";

export const store = configureStore({
  reducer: {
  auth: authReducer,
  movies: moviesReducer,
  search: searchReducer
}
});