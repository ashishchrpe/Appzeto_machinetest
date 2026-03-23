// export default function SeatGrid({ seats, selected, toggle }) {
//   return (
//     <div className="grid grid-cols-6 gap-3">
//       {seats.map(seat => (
//         <div
//           key={seat.seatNumber}
//           onClick={() => toggle(seat)}
//           className={`p-3 text-center rounded cursor-pointer
//           ${seat.isBooked ? "bg-red-500" :
//             seat.lockedBy ? "bg-yellow-400" :
//             selected.includes(seat.seatNumber) ? "bg-blue-500" :
//             "bg-green-300"}`}
//         >
//           {seat.seatNumber}
//         </div>
//       ))}
//     </div>
//   );
// }


export default function SeatGrid({ seats, selected, toggle }) {
  return (
    <div className="w-full flex flex-col items-center">

      {/* SCREEN */}
      <div className="w-full max-w-md text-center mb-6">
        <div className="bg-gray-300 text-gray-700 py-2 rounded-md text-sm font-semibold shadow">
          SCREEN
        </div>
      </div>

      {/* SEATS GRID */}
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
        {seats.map((seat) => {
          let bgColor = "bg-gray-200";
          let textColor = "text-black";

          if (seat.isBooked) {
            bgColor = "bg-red-500";
            textColor = "text-white";
          } else if (seat.lockedBy) {
            bgColor = "bg-yellow-400";
          } else if (selected.includes(seat.seatNumber)) {
            bgColor = "bg-blue-500";
            textColor = "text-white";
          } else {
            bgColor = "bg-green-400 hover:bg-green-500";
          }

          return (
            <button
              key={seat.seatNumber}
              onClick={() => toggle(seat)}
              disabled={seat.isBooked}
              className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg text-sm font-medium shadow transition duration-200
              ${bgColor} ${textColor} 
              ${!seat.isBooked ? "hover:scale-105 cursor-pointer" : "cursor-not-allowed opacity-70"}
              `}
            >
              {seat.seatNumber}
            </button>
          );
        })}
      </div>

      {/* LEGEND */}
      <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-green-400 rounded"></span> Available
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-blue-500 rounded"></span> Selected
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-yellow-400 rounded"></span> Locked
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-red-500 rounded"></span> Booked
        </div>
      </div>
    </div>
  );
}