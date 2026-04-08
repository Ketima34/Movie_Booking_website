import React, { useState } from "react";
import { Clock } from "lucide-react";
import { Link ,  useParams } from "react-router-dom";
import { dummyShowsData } from "../assets/assets";

const SeatLayout = ({ onCheckout }) => {
  const { id } = useParams();

  // Find movie by ID (handling both number and string types)
  const currentMovie = dummyShowsData.find((movie) => movie.id.toString() === id || movie._id === id);

  // --- Basic State ---
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedTime, setSelectedTime] = useState("06:30");

  const times = ["06:30", "09:30", "12:00", "04:30", "08:00"];
  const rows = ["A", "B", "C", "D", "E", "F", "G"];
  const TICKET_PRICE = 15;

  // Error handling if movie is not found
  if (!currentMovie) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-xl opacity-50">Movie selection not found...</p>
      </div>
    );
  }

  const handleSeatClick = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((id) => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleCheckout = () => {
    if (selectedSeats.length > 0 && currentMovie) {

      const bookingData = {
        id: Date.now(), // Unique ID for the list key
        movieTitle: currentMovie.title,
        duration: `${currentMovie.runtime} minutes`,
        // For now, this is static, but it will be saved per booking
        date: "13th May 2026",
        time: selectedTime,
        price: selectedSeats.length * TICKET_PRICE,
        totalTickets: selectedSeats.length,
        seats: selectedSeats,
        image: currentMovie.poster_path
      };

      // Send data to App.jsx state
      onCheckout(bookingData);

      // Redirect to the list
    
    }
  };

  return (
    <main className="min-h-screen bg-black text-white font-sans pt-32 pb-20 flex flex-col items-center">
      {/* Dynamic Header */}
      <div className="text-center mb-16">
        <h2 className="text-2xl font-semibold mb-2">Select Your Seat</h2>
        <p className="text-[#FF2D55] font-bold tracking-widest uppercase text-sm">
          {currentMovie.title}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-20 items-start justify-center w-full max-w-6xl px-10">

        {/* Sidebar: Available Timings */}
        <aside className="w-56 bg-[#150a0a] border border-white/5 p-6 rounded-[28px] backdrop-blur-sm">
          <h3 className="text-[10px] uppercase tracking-widest opacity-60 font-bold mb-6">Available Timings</h3>
          <div className="flex flex-col gap-2">
            {times.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all text-sm font-medium ${selectedTime === time
                  ? "bg-[#FF2D55] text-white shadow-lg"
                  : "opacity-60 hover:opacity-100 hover:bg-white/5"
                  }`}
              >
                <Clock size={16} />
                {time}
              </button>
            ))}
          </div>
        </aside>

        {/* Seating Section */}
        <section className="flex flex-col items-center">

          {/* Curved Screen Line */}
          <div className="relative w-[600px] mb-20 flex flex-col items-center group">
            <div className="absolute top-0 w-full h-[40px] bg-gradient-to-b from-white/20 to-transparent blur-xl rounded-[50%] -z-10"></div>
            <div
              className="w-full h-[4px] bg-white rounded-[50%] shadow-[0_4px_20px_rgba(255,255,255,0.8)]"
              style={{ clipPath: "ellipse(50% 100% at 50% 0%)" }}
            ></div>
            <span className="text-[10px] tracking-[0.8em] opacity-60 mt-8 uppercase font-black text-white">Screen Size</span>
          </div>

          <div className="flex flex-col gap-3 w-full">
            {rows.map((row) => (
              <React.Fragment key={row}>
                {row === "E" && <div className="h-10" />}

                <div className="flex items-center justify-center gap-4">
                  <span className="text-[10px] opacity-100 w-4 font-bold">{row}</span>

                  {/* Left Block */}
                  <div className="flex gap-2">
                    {[...Array(9)].map((_, i) => {
                      const seatId = `${row}${i + 1}`;
                      const isSelected = selectedSeats.includes(seatId);
                      return (
                        <button
                          key={seatId}
                          onClick={() => handleSeatClick(seatId)}
                          className={`w-[20px] h-[20px] border rounded-md transition-all duration-200 ${isSelected
                            ? "bg-[#FF2D55] border-[#FF2D55] shadow-[0_0_15px_rgba(255,45,85,0.6)] scale-110"
                            : "border-[#D70040] hover:border-[#D70040]/50"
                            }`}
                        />
                      );
                    })}
                  </div>

                  {/* Aisle and Right Block */}
                  {["C", "D", "E", "F", "G"].includes(row) && (
                    <>
                      <div className="w-12" />
                      <div className="flex gap-2">
                        {[...Array(9)].map((_, i) => {
                          const seatId = `${row}${i + 10}`;
                          const isSelected = selectedSeats.includes(seatId);
                          return (
                            <button
                              key={seatId}
                              onClick={() => handleSeatClick(seatId)}
                              className={`w-[20px] h-[20px] border rounded-md transition-all duration-200 ${isSelected
                                ? "bg-[#FF2D55] border-[#FF2D55] shadow-[0_0_15px_rgba(255,45,85,0.6)] scale-110"
                                : "border-[#D70040] hover:border-[#D70040]/50"
                                }`}
                            />
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>

                {/* Numbers */}
                {(row === "B" || row === "G") && (
                  <div className="flex justify-center mb-1">
                    <div className="w-8" />
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <span key={num} className="w-[20px] text-center text-[9px] opacity-100 font-bold">{num}</span>
                      ))}
                    </div>
                    {row === "G" && (
                      <>
                        <div className="w-12" />
                        <div className="flex gap-2">
                          {[10, 11, 12, 13, 14, 15, 16, 17, 18].map((num) => (
                            <span key={num} className="w-[20px] text-center text-[9px] opacity-100 font-bold">{num}</span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Checkout Footer */}
          <footer className="mt-20 flex flex-col items-center gap-6">
            {selectedSeats.length > 0 && (
              <div className="text-[11px] uppercase tracking-widest font-bold opacity-60 bg-white/5 px-6 py-2 rounded-full border border-white/5">
                {selectedSeats.length} Seats Selected — ${selectedSeats.length * TICKET_PRICE}
              </div>
            )}

           <Link to= '/my-booking' >
         
            <button
              onClick={handleCheckout}
              disabled={selectedSeats.length === 0}
              className={`flex items-center gap-3 px-10 py-4 rounded-full font-bold transition-all ${selectedSeats.length > 0
                ? "bg-[#FF2D55] text-white hover:scale-105 shadow-xl shadow-[#FF2D55]/20 cursor-pointer"
                : "bg-white/5 text-white/20 cursor-not-allowed"
                }`}
            >
              Proceed to checkout
              <span className="text-xl">→</span>
            </button> 
             </Link>
          </footer>
        </section>
      </div>
    </main>
  );
};

export default SeatLayout;