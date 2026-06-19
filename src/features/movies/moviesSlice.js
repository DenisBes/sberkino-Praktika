import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

import axios from "axios";

import {
  API_KEY,
  BASE_URL
} from "../../api/omdb";

export const fetchMovies =
  createAsyncThunk(
    "movies/fetchMovies",

    async () => {

      const requests = [

        "Marvel",

        "Batman",

        "Star Wars",

        "Harry Potter",

        "Avengers"

      ];

      const responses =
        await Promise.all(

          requests.map(search =>
            axios.get(
              `${BASE_URL}?apikey=${API_KEY}&s=${search}`
            )
          )

        );

      return responses.flatMap(
        response =>
          response.data.Search || []
      );
    }
  );

const moviesSlice = createSlice({
  name: "movies",

  initialState: {
    movies: [],
    loading: false
  },

  extraReducers: (builder) => {

    builder

      .addCase(
        fetchMovies.pending,
        (state) => {
          state.loading = true;
        }
      )

      .addCase(
        fetchMovies.fulfilled,
        (state, action) => {
          state.loading = false;
          state.movies = action.payload;
        }
      )

      .addCase(
        fetchMovies.rejected,
        (state) => {
          state.loading = false;
        }
      );

  }
});

export default moviesSlice.reducer;