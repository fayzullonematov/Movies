import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import movies from "./components/Movies.jsx";

const Movies = () => {
  return (
    <div className="movies-container">
      {movies.map((movie) => (
        <div className="movie-card" key={movie.id}>
          <img src={movie.image} alt={movie.title} />
          <h2>{movie.title}</h2>
          <p>
            <strong>Chiqarilgan:</strong> {movie.release}
          </p>
          <p>
            <strong>Janr:</strong> {movie.genre}
          </p>
          <p>
            <strong>Reyting:</strong> {movie.rating}
          </p>
          <p>
            <strong>Tili:</strong> {movie.language}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Movies;
