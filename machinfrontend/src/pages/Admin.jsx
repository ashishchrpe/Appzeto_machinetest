


// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { createMovie, getMovies } from "../api/admin";


// const Admin = () => {
//   const [movies, setMovies] = useState([]);
//   const navigate = useNavigate();

//   const initialForm = {
//     title: "",
//     description: "",
//     duration: "",
//     genre: "",
//     releaseDate: "",
//     cast: "",
//     language: "",
//   };

//   const [form, setForm] = useState(initialForm);

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const data = {
//         ...form,
//         duration: Number(form.duration),
//         cast: form.cast.split(","),
//       };

//       await createMovie(data);
//       alert("Movie Created ✅");

//       // 🔥 form reset here
//       setForm(initialForm);

//       loadMovies();

//     } catch (err) {
//       alert(err.response?.data?.message || "Error");
//     }
//   };

//   const loadMovies = async () => {
//     const res = await getMovies();
//     setMovies(res.data);
//   };

//   useEffect(() => {
//     loadMovies();
//   }, []);

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Admin Panel</h2>

//       {/* FORM */}
//       <form onSubmit={handleSubmit} className="grid gap-3 mb-6">
//         <input name="title" value={form.title} placeholder="Title" onChange={handleChange} className="border p-2" />
//         <input name="description" value={form.description} placeholder="Description" onChange={handleChange} className="border p-2" />
//         <input name="duration" value={form.duration} placeholder="Duration" onChange={handleChange} className="border p-2" />
//         <input name="genre" value={form.genre} placeholder="Genre" onChange={handleChange} className="border p-2" />
//         <input name="releaseDate" value={form.releaseDate} type="date" onChange={handleChange} className="border p-2" />
//         <input name="cast" value={form.cast} placeholder="Cast (comma separated)" onChange={handleChange} className="border p-2" />
//         <input name="language" value={form.language} placeholder="Language" onChange={handleChange} className="border p-2" />

//         <button className="bg-black text-white p-2">
//           Create Movie
//         </button>
//       </form>

//       <button
//         onClick={() => navigate("/admin/shows")}
//         className="bg-black text-white p-2 mt-4"
//        >
//             Create Shows
//       </button>

//       {/* MOVIES LIST */}
//       <div>
//         <h3 className="text-xl font-semibold mb-2">Movies</h3>
//         {movies.map((m) => (
//           <div key={m._id} className="border p-2 mb-2">
//             {m.title}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Admin;


import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createMovie, getMovies } from "../api/admin";

const Admin = () => {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  const initialForm = {
    title: "",
    description: "",
    duration: "",
    genre: "",
    releaseDate: "",
    cast: "",
    language: "",
  };

  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = {
        ...form,
        duration: Number(form.duration),
        cast: form.cast.split(","),
      };

      await createMovie(data);
      alert("Movie Created ✅");

      setForm(initialForm);
      loadMovies();

    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const loadMovies = async () => {
    const res = await getMovies();
    setMovies(res.data);
  };

  useEffect(() => {
    loadMovies();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
        🎬 Admin Dashboard
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        {/* FORM CARD */}
        <div className="bg-white p-5 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">Create Movie</h3>

          <form onSubmit={handleSubmit} className="grid gap-3">

            <input
              name="title"
              value={form.title}
              placeholder="Title"
              onChange={handleChange}
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              name="description"
              value={form.description}
              placeholder="Description"
              onChange={handleChange}
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              name="duration"
              value={form.duration}
              placeholder="Duration (min)"
              onChange={handleChange}
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              name="genre"
              value={form.genre}
              placeholder="Genre"
              onChange={handleChange}
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              name="releaseDate"
              value={form.releaseDate}
              type="date"
              onChange={handleChange}
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              name="cast"
              value={form.cast}
              placeholder="Cast (comma separated)"
              onChange={handleChange}
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              name="language"
              value={form.language}
              placeholder="Language"
              onChange={handleChange}
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />

            <button className="bg-red-500 hover:bg-red-600 text-white py-2 rounded mt-2 transition">
              Create Movie
            </button>
          </form>

          <button
            onClick={() => navigate("/admin/shows")}
            className="w-full mt-4 bg-black hover:bg-gray-800 text-white py-2 rounded transition"
          >
            ➕ Create Shows
          </button>
        </div>

        {/* MOVIES LIST */}
        <div className="bg-white p-5 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">Movies List</h3>

          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
            {movies.map((m) => (
              <div
                key={m._id}
                className="p-3 border rounded-lg flex justify-between items-center hover:bg-gray-50 transition"
              >
                <div>
                  <p className="font-medium text-gray-800">{m.title}</p>
                  <p className="text-sm text-gray-500">
                    {m.genre} • {m.language}
                  </p>
                </div>

                <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                  {m.duration} min
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Admin;