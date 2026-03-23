// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Movies from "./pages/Movies";
// import MovieDetail from "./pages/MovieDetail";
// import SeatSelection from "./pages/SeatSelection";
// import BookingHistory from "./pages/BookingHistory";
// import Admin from "./pages/Admin";
// import AdminShows from "./pages/AdminShows";

// export default function App() {
//   return (
//     <BrowserRouter> 
//       <Navbar />  
//       <Routes>
//         <Route path="/" element={<Movies />} />
//         <Route path="/movie/:id" element={<MovieDetail />} />
//         <Route path="/seats/:id" element={<SeatSelection />} />
//         <Route path="/history" element={<BookingHistory />} />
//         <Route path="/admin"  element={<Admin/>}/>
//         <Route path="/admin/shows" element={<AdminShows />} />
//       </Routes> 
//     </BrowserRouter>
//   );
// }


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Movies from "./pages/Movies";
import MovieDetail from "./pages/MovieDetail";
import SeatSelection from "./pages/SeatSelection";
import BookingHistory from "./pages/BookingHistory";
import Admin from "./pages/Admin";
import AdminShows from "./pages/AdminShows";

export default function App() {
  return (
    <BrowserRouter>

      {/* NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <div className="pt-16 min-h-screen bg-gray-100">
        <Routes>

          {/* USER ROUTES */}
          <Route path="/" element={<Movies />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/seats/:id" element={<SeatSelection />} />
          <Route path="/history" element={<BookingHistory />} />

          {/* ADMIN ROUTES */}
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/shows" element={<AdminShows />} />

          {/* 404 PAGE */}
          <Route
            path="*"
            element={
              <div className="flex flex-col items-center justify-center h-[80vh]">
                <h1 className="text-4xl font-bold">404</h1>
                <p className="text-gray-500 mt-2">Page Not Found</p>
              </div>
            }
          />

        </Routes>
      </div>

    </BrowserRouter>
  );
}