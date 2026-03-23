// import { useEffect, useState } from "react";
// import { API } from "../api";

// export default function BookingHistory() {
//   const [data, setData] = useState([]);
//   const userId = "user1";

//   useEffect(() => {
//     API.get(`/bookings/${userId}`).then(res => setData(res.data));
    
//   }, []);

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold">My Bookings</h2>

//       {/* {data.map(b => (
//         <div key={b._id} className="border p-3 mt-3">
//           <p>Seats: {b.seats.join(", ")}</p>
//           <p>Total: ₹{b.totalPrice}</p>
//         </div> */}
        
//       {data.map(b => (
//         <div key={b._id} className="border p-3 mt-3 rounded shadow">
          
//           <p className="font-bold text-lg">
//             🎬 {b.movieTitle}
//           </p>

//           <p>Seats: {b.seats.join(", ")}</p>
//           <p>Total: ₹{b.totalPrice}</p>

//         </div>
//       ))}
//     </div>
//   );
// }



 import { useEffect, useState } from "react";
import { API } from "../api";

export default function BookingHistory() {
  const [data, setData] = useState([]);
  const userId = "user1";

  useEffect(() => {
    API.get(`/bookings/${userId}`).then((res) => setData(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
        🎟 My Bookings
      </h2>

      {/* EMPTY STATE */}
      {data.length === 0 && (
        <div className="text-center text-gray-500 mt-10">
          No bookings yet 😔
        </div>
      )}

      {/* BOOKINGS GRID */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((b) => (
          <div
            key={b._id}
            className="bg-white rounded-xl shadow-md p-4 border hover:shadow-lg transition"
          >
            {/* MOVIE TITLE */}
            <h3 className="text-lg font-bold text-red-500 mb-2">
              🎬 {b.movieTitle}
            </h3>

            {/* INFO */}
            <div className="text-sm text-gray-600 space-y-1">
              <p>🎟 Seats: {b.seats.join(", ")}</p>
              <p>💰 Total: ₹{b.totalPrice}</p>
            </div>

            {/* FOOTER */}
            <div className="mt-4 flex justify-between items-center">
              <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                Booking ID
              </span>

              <span className="text-xs text-gray-500">
                {b._id.slice(-5)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}