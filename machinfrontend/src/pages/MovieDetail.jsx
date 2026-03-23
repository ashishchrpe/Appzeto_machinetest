// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { API } from "../api";

// export default function MovieDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [movie, setMovie] = useState(null);
//   const [shows, setShows] = useState([]);

//   useEffect(() => {
//     API.get(`/movies/${id}`).then(res => setMovie(res.data));
//     API.get(`/shows/movie/${id}`).then(res => setShows(res.data));
//   }, []);

//   if (!movie) return <p>Loading...</p>;

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold">{movie.title}</h1>
//       <p>{movie.description}</p>

//       <h2 className="mt-4 font-bold">Shows:</h2>

//       {shows.map(show => (
//         <button
//           key={show._id}
//           onClick={() => navigate(`/seats/${show._id}`)}
//           className="bg-blue-500 text-white px-4 py-2 m-2"
//         >
//           {show.time}
//         </button>
//       ))}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API } from "../api";

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);

  useEffect(() => {
    API.get(`/movies/${id}`).then(res => setMovie(res.data));
    API.get(`/shows/movie/${id}`).then(res => setShows(res.data));
  }, []);

  if (!movie) return <p className="p-6">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-black to-gray-800 text-white p-6 md:p-10">
        <div className="max-w-5xl mx-auto">

          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            🎬 {movie.title}
          </h1>

          <p className="text-gray-300 max-w-2xl">
            {movie.description}
          </p>

          {/* INFO */}
          <div className="flex flex-wrap gap-3 mt-4 text-sm">
            <span className="bg-gray-700 px-3 py-1 rounded">
              {movie.genre}
            </span>
            <span className="bg-gray-700 px-3 py-1 rounded">
              {movie.language}
            </span>
            <span className="bg-gray-700 px-3 py-1 rounded">
              {movie.duration} min
            </span>
          </div>
        </div>
      </div>

      {/* SHOWS SECTION */}
      <div className="max-w-5xl mx-auto p-6">

        <h2 className="text-xl font-bold mb-4 text-gray-800">
          🎟 Available Shows
        </h2>

        {shows.length === 0 ? (
          <p className="text-gray-500">No shows available</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {shows.map((show) => (
              <button
                key={show._id}
                onClick={() => navigate(`/seats/${show._id}`)}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow transition"
              >
                {show.time} PM
              </button>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}