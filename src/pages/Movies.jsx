import { useEffect, useState } from "react";

import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";

import Layout from "../components/Layout/Layout";

import MovieCard from "../components/MovieCard/MovieCard";

import {
  fetchMovies
} from "../features/movies/moviesSlice";

export default function Movies() {

  const dispatch = useDispatch();

  const {
    movies,
    loading
  } = useSelector(
    state => state.movies
  );

  const query =
  useSelector(
    state => state.search.query
  );

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  const filteredMovies =
  movies.filter(movie =>
    movie.Title
      ?.toLowerCase()
      .includes(
        query.toLowerCase()
      )
  );

  return (
    <Layout>

      <h1>
        Каталог фильмов
      </h1>

      {loading && (
        <p>
          Загрузка...
        </p>
      )}

      {!loading &&
        filteredMovies.length === 0 && (
          <p>
            Фильмы не найдены
          </p>
      )}

      <div className="movies-grid">

        {filteredMovies.map(movie => (

          <MovieCard
            key={
              movie.imdbID ||
              movie.id
            }
            movie={movie}
          />

        ))}

      </div>

    </Layout>
  );
}