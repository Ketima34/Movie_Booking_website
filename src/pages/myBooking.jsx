import React from 'react';

const MyBooking = ({ bookings }) => {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white font-sans px-6 py-32">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold mb-10 tracking-tight opacity-60">My Bookings</h3>

        <div className="flex flex-col gap-6">
          {bookings.length === 0 ? (
            <div className="text-center opacity-40 py-20 border border-dashed border-white/10 rounded-3xl">
              No bookings yet. Time to watch a movie!
            </div>
          ) : (
            bookings.map((booking) => (
              <div 
                key={booking.id} 
                className="relative group overflow-hidden rounded-3xl border border-white/5 bg-[#121212] hover:border-[#FF2D55]/30 transition-all duration-500"
              >
                <div className="flex flex-col md:flex-row items-center gap-8 p-6">
                  
                  {/* Movie Poster */}
                  <div className="w-32 h-44 flex-shrink-0 overflow-hidden rounded-2xl shadow-2xl">
                    <img 
                      src={booking.image} 
                      alt={booking.movieTitle}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                  </div>

                  {/* Booking Details */}
                  <div className="flex-grow space-y-2 text-center md:text-left">
                    <h4 className="text-xl font-bold text-white">{booking.movieTitle}</h4>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm opacity-60">
                      <span>{booking.duration}</span>
                      <span>•</span>
                      <span className="text-[#FF2D55] font-semibold">{booking.date}</span>
                      <span>•</span>
                      <span>{booking.time}</span>
                    </div>
                    
                    <div className="pt-4 flex flex-wrap justify-center md:justify-start gap-2">
                      {booking.seats.map(seat => (
                        <span key={seat} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold tracking-widest uppercase">
                          {seat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price Tag */}
                  <div className="md:border-l border-white/5 md:pl-8 flex flex-col items-center justify-center">
                    <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-1">Total Paid</p>
                    <p className="text-2xl font-black text-[#FF2D55]">${booking.price}</p>
                    <span className="mt-2 text-[9px] px-2 py-1 bg-green-500/10 text-green-500 rounded-full uppercase font-bold tracking-tighter">
                      Confirmed
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
};

export default MyBooking;
