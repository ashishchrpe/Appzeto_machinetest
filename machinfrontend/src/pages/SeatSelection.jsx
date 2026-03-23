// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { API } from "../api";

// const SeatSelection = () => {
//   const { id } = useParams();

//   const [show, setShow] = useState(null);
//   const [selectedSeats, setSelectedSeats] = useState([]);

//   useEffect(() => {
//     fetchShow();
//   }, []);

//   const fetchShow = async () => {
//     const res = await API.get(`/show/${id}`);
//     setShow(res.data);
//   };

//   const toggleSeat = (seat) => {
//     if (seat.isBooked) return;

//     if (selectedSeats.includes(seat.seatNumber)) {
//       setSelectedSeats(selectedSeats.filter(s => s !== seat.seatNumber));
//     } else {
//       setSelectedSeats([...selectedSeats, seat.seatNumber]);
//     }
//   };

//   const handleLockSeats = async () => {
//     try {
//       await API.post("/seats/lock", {
//         showId: id,
//         seats: selectedSeats,
//         userId: "user1"
//       });

//       alert("Seats Locked 🔒");

//     } catch (err) {
//       alert(err.response?.data?.message);
//     }
//   };

//   const handleBookSeats = async () => {
//     try {
//       const res = await API.post("/book", {
//         showId: id,
//         seats: selectedSeats,
//         userId: "user1",
//         movieTitle: show.movieId.title
//       });

//       alert("Booking Done ✅");

//       fetchShow(); // refresh seats

//     } catch (err) {
//       alert(err.response?.data?.message);
//     }
//   };

//   if (!show) return <p>Loading...</p>;

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">Select Seats</h2>

//       {/* SCREEN */}
//       <div className="text-center mb-4 bg-gray-200 p-2">
//         SCREEN
//       </div>

//       {/* SEATS GRID */}
//       <div className="grid grid-cols-8 gap-2 justify-center">
//         {show.seats.map((seat) => (
//           <button
//             key={seat.seatNumber}
//             onClick={() => toggleSeat(seat)}
//             className={`p-2 border rounded
//               ${seat.isBooked ? "bg-red-500 text-white" : ""}
//               ${selectedSeats.includes(seat.seatNumber) ? "bg-green-500 text-white" : ""}
//               ${!seat.isBooked && !selectedSeats.includes(seat.seatNumber) ? "bg-gray-200" : ""}
//             `}
//           >
//             {seat.seatNumber}
//           </button>
//         ))}
//       </div>

//       {/* ACTION BUTTONS */}
//       <div className="mt-6 flex gap-4">
//         <button
//           onClick={handleLockSeats}
//           className="bg-yellow-500 text-white px-4 py-2"
//         >
//           Lock Seats
//         </button>

//         <button
//           onClick={handleBookSeats}
//           className="bg-black text-white px-4 py-2"
//         >
//           Book Seats
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SeatSelection;
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { API } from "../api";

const SeatSelection = () => {
  const { id } = useParams();

  const [show, setShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    fetchShow();
  }, []);

  const fetchShow = async () => {
    const res = await API.get(`/show/${id}`);
    setShow(res.data);
  };

  const toggleSeat = (seat) => {
    if (seat.isBooked) return;

    if (selectedSeats.includes(seat.seatNumber)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat.seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seat.seatNumber]);
    }
  };

  const handleLockSeats = async () => {
    try {
      await API.post("/seats/lock", {
        showId: id,
        seats: selectedSeats,
        userId: "user1",
      });

      alert("Seats Locked 🔒");
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  const handleBookSeats = async () => {
    try {
      await API.post("/book", {
        showId: id,
        seats: selectedSeats,
        userId: "user1",
        movieTitle: show.movieId.title,
      });

      alert("Booking Done ✅");
      setSelectedSeats([]);
      fetchShow();
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  if (!show) return <p className="p-6">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* TITLE */}
      <h2 className="text-2xl font-bold text-center mb-4">
        🎟 Select Your Seats
      </h2>

      {/* SCREEN */}
      <div className="flex justify-center mb-6">
        <div className="w-2/3 bg-gradient-to-r from-gray-300 to-gray-400 text-center py-2 rounded shadow-inner">
          🎬 SCREEN
        </div>
      </div>

      {/* SEATS */}
      <div className="flex justify-center">
        <div className="grid grid-cols-8 gap-3 bg-white p-6 rounded-xl shadow">

          {show.seats.map((seat) => (
            <button
              key={seat.seatNumber}
              onClick={() => toggleSeat(seat)}
              className={`w-10 h-10 text-sm rounded-md transition
              
              ${seat.isBooked ? "bg-red-500 text-white cursor-not-allowed" : ""}
              ${selectedSeats.includes(seat.seatNumber) ? "bg-green-500 text-white" : ""}
              ${!seat.isBooked && !selectedSeats.includes(seat.seatNumber) ? "bg-gray-200 hover:bg-gray-300" : ""}
              
              `}
            >
              {seat.seatNumber}
            </button>
          ))}

        </div>
      </div>

      {/* LEGEND */}
      <div className="flex justify-center gap-6 mt-6 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-gray-300 rounded"></span> Available
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-green-500 rounded"></span> Selected
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-red-500 rounded"></span> Booked
        </div>
      </div>

      {/* ACTION PANEL */}
      <div className="fixed bottom-0 left-0 w-full bg-white shadow-lg p-4 flex justify-between items-center">

        <div>
          <p className="text-sm text-gray-500">Selected Seats</p>
          <p className="font-bold">
            {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}
          </p>
        </div>

        <div className="flex gap-3">

          <button
            disabled={selectedSeats.length === 0}
            onClick={handleLockSeats}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            Lock
          </button>

          <button
            disabled={selectedSeats.length === 0}
            onClick={handleBookSeats}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded disabled:opacity-50"
          >
            Book Now
          </button>

        </div>
      </div>
    </div>
  );
};

export default SeatSelection;