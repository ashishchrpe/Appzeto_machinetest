// import { useEffect, useState } from "react";
// import { getMovies, createShow } from "../api/admin";

// const AdminShows = () => {
//   const [movies, setMovies] = useState([]);
//   const [form, setForm] = useState({
//     movieId: "",
//     time: "",
//     totalSeats: "",
//   });

//   useEffect(() => {
//     loadMovies();
//   }, []);

//   const loadMovies = async () => {
//     const res = await getMovies();
//     setMovies(res.data);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await createShow({
//         ...form,
//         totalSeats: Number(form.totalSeats),
//       });

//       alert("Show Created ✅");

//     } catch (err) {
//       alert(err.response?.data?.message);
//     }
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">Create Show</h2>

//       <form onSubmit={handleSubmit} className="grid gap-3 w-80">
        
//         <select
//           onChange={(e) => setForm({ ...form, movieId: e.target.value })}
//           className="border p-2"
//         >
//           <option>Select Movie</option>
//           {movies.map((m) => (
//             <option key={m._id} value={m._id}>
//               {m.title}
//             </option>
//           ))}
//         </select>

//         <input
//           placeholder="Time (6PM)"
//           onChange={(e) => setForm({ ...form, time: e.target.value })}
//           className="border p-2"
//         />

//         <input
//           placeholder="Total Seats"
//           onChange={(e) => setForm({ ...form, totalSeats: e.target.value })}
//           className="border p-2"
//         />

//         <button className="bg-black text-white p-2">
//           Create Show
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AdminShows;



import { useEffect, useState } from "react";
import { getMovies, createShow } from "../api/admin";

const AdminShows = () => {
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState({
    movieId: "",
    time: "",
    totalSeats: "",
  });

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    const res = await getMovies();
    setMovies(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createShow({
        ...form,
        totalSeats: Number(form.totalSeats),
      });

      alert("Show Created ✅");

      // reset form
      setForm({
        movieId: "",
        time: "",
        totalSeats: "",
      });

    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          🎬 Create Show
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* MOVIE SELECT */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Select Movie
            </label>
            <select
              value={form.movieId}
              onChange={(e) => setForm({ ...form, movieId: e.target.value })}
              className="w-full mt-1 border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="">Choose a movie</option>
              {movies.map((m) => (
                <option key={m._id} value={m._id}>
                  {m.title}
                </option>
              ))}
            </select>
          </div>

          {/* TIME */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Show Time
            </label>
            <input
              value={form.time}
              placeholder="e.g. 6:00 PM"
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              className="w-full mt-1 border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* TOTAL SEATS */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Total Seats
            </label>
            <input
              value={form.totalSeats}
              placeholder="e.g. 60"
              onChange={(e) => setForm({ ...form, totalSeats: e.target.value })}
              className="w-full mt-1 border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* BUTTON */}
          <button className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded transition">
            Create Show
          </button>
        </form>

      </div>
    </div>
  );
};

export default AdminShows;