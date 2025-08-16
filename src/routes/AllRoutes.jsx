import { MovieList } from "../pages/MovieList";
import { MovieDetails } from "../pages/MovieDetails";
import { Route, Routes } from "react-router-dom";
import { Search } from "../pages/Search";
import { PageNotFound } from "../pages/PageNotFound";

const AllRoutes = () => {
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <MovieList
              title="Your Guide To Great Movies"
              apiPath="movie/now_playing"
            />
          }
        />
        <Route
          path="/movies/popular"
          element={<MovieList title="Popular Movies" apiPath="movie/popular" />}
        />

        <Route
          path="/movies/toprated"
          element={
            <MovieList title="Top Rated Movies" apiPath="movie/top_rated" />
          }
        />
        <Route
          path="/movies/upcoming"
          element={
            <MovieList title="Upcoming Movies" apiPath="movie/upcoming" />
          }
        />

        <Route path="/movie/:id" element={<MovieDetails />} />

        <Route path="search" element={<Search apiPath="search/movie" />} />

        <Route path="*" element={<PageNotFound />} title="page not found" />
      </Routes>
    </div>
  );
};

export default AllRoutes;
