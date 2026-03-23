// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <div className="bg-black text-white p-4 flex justify-between">
//       <Link to="/">🎬 BookMyShow Lite</Link>
//       <Link to="/history">Bookings</Link>
//     </div>
//   );
// }


import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkStyle = (path) =>
    `px-4 py-2 rounded-md text-sm font-medium transition ${
      location.pathname === path
        ? "bg-red-500 text-white"
        : "text-gray-300 hover:text-white hover:bg-gray-800"
    }`;

  return (
    <nav className="bg-black/90 backdrop-blur sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* LOGO */}
        <Link
          to="/"
          className="text-xl md:text-2xl font-bold text-red-500"
        >
          🎬 BookMyShow Lite
        </Link>

        {/* NAV LINKS */}
        <div className="flex items-center gap-2 md:gap-4">
          <Link to="/" className={linkStyle("/")}>
            Home
          </Link>

          <Link to="/history" className={linkStyle("/history")}>
            My Bookings
          </Link>
        </div>
      </div>
    </nav>
  );
}