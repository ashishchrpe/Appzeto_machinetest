// import { useEffect, useState } from "react";
// import { API } from "../api.js";
// import { useNavigate } from "react-router-dom";

// export default function Movies() {
//   const [movies, setMovies] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     API.get("/movies").then(res => setMovies(res.data));
//   }, []);

//   return (
//     <div className="p-6 grid grid-cols-3 gap-5">
//       {movies.map(movie => (
//         <div
//           key={movie._id}
//           className="border p-4 rounded shadow cursor-pointer"
//           onClick={() => navigate(`/movie/${movie._id}`)}
//         >
//           <h2 className="text-xl font-bold">{movie.title}</h2>
//           <p>{movie.genre}</p>
//           <p>{movie.language}</p>
//           <p>{movie.duration} min</p>
//         </div>
//       ))}
     
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { API } from "../api.js";
import { useNavigate } from "react-router-dom";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/movies").then(res => setMovies(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
        🎬 Now Showing
      </h1>

      {/* GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {movies.map((movie) => (
          <div
            key={movie._id}
            onClick={() => navigate(`/movie/${movie._id}`)}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden"
          >

            {/* IMAGE PLACEHOLDER */}
            <div className="h-48 bg-gradient-to-r from-gray-300 to-gray-400 flex items-center justify-center text-gray-600 text-lg font-semibold">
              🎬 Poster
            </div>

            {/* CONTENT */}
            <div className="p-4">

              <h2 className="text-lg font-bold text-gray-800 truncate">
                {movie.title}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                {movie.genre} • {movie.language}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                ⏱ {movie.duration} min
              </p>

              {/* BUTTON */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/movie/${movie._id}`);
                }}
                className="mt-3 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm transition"
              >
                Book Now
              </button>

            </div>
          </div>
        ))}

      </div>

      {/* EMPTY STATE */}
      {movies.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No movies available
        </p>
      )}

    </div>
  );
}