import { useEffect, useState } from "react";
import Title from "../components/Title";
import { assets} from "../assets/assets";
import {useAppContext} from '../context/AppContext'

const MyBookings = () => {

  const {axios, getToken, user} = useAppContext()
  const [bookings, setBookings] = useState([])

  const fetchUserBookings = async ()=>{
    try {
      const {data} = await axios.get('/api/bookings/user', {headers:{
        Authorization: `Bearer ${await getToken()}`}})
        if(data.success){
          setBookings(data.bookings)
        }else{
          toast.error(data.message)
        }
    } catch (error) {
       toast.error(error.message)
    }
  }

  const handlePayment = async (bookingId)=>{
    try {
      const {data} = await axios.post('/api/bookings/stripe-payment',
        {bookingId}, {headers: {Authorization: `Bearer ${await getToken()}`}})
        if(data.success){
          window.location.href = data.url
        }else{
          toast.error(data.message)
        }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    if(user){
      fetchUserBookings()
    }
  },[user])

  return (
    <div className="py-28 md:pb-36 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32">
      <Title
        title="My Bookings"
        subTitle="Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks."
        align="left"
      />

      <div className="max-w-6xl mt-10 w-full text-gray-800">
        {/* ----- Table Headers (Desktop Only) ----- */}
        <div className="hidden md:grid grid-cols-[3fr_2fr_1fr] border-b border-gray-300 font-semibold text-sm py-3 text-gray-700">
          <div>Hotel</div>
          <div>Date & Time</div>
          <div>Payment</div>
        </div>

        {/* ----- Booking Items ----- */}
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] py-6 border-b border-gray-200 gap-6"
          >
            {/* ---- Hotel Details ---- */}
            <div className="flex flex-col md:flex-row gap-4">
              <img
                src={booking.room.images[0]}
                alt="hotel-img"
                className="w-full md:w-44 h-32 object-cover rounded-xl shadow-md"
              />

              <div className="flex flex-col gap-2">
                <p className="font-semibold text-lg">
                  {booking.hotel.name}
                  <span className="text-sm text-gray-600">
                    {" "}
                    ({booking.room.roomType})
                  </span>
                </p>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <img src={assets.locationIcon} className="w-4" />
                  <span>{booking.hotel.address}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <img src={assets.guestsIcon} className="w-4" />
                  <span>Guests: {booking.guests}</span>
                </div>

                <p className="text-base font-medium">
                  Total:{" "}
                  <span className="font-semibold text-gray-900">
                    ${booking.totalPrice}
                  </span>
                </p>
              </div>
            </div>

            {/* ---- Date & Time ---- */}
            <div className="flex md:items-center gap-10 text-sm">
              <div>
                <p className="font-medium">Check-In</p>
                <p className="text-gray-500">
                  {new Date(booking.checkInDate).toDateString()}
                </p>
              </div>

              <div>
                <p className="font-medium">Check-Out</p>
                <p className="text-gray-500">
                  {new Date(booking.checkOutDate).toDateString()}
                </p>
              </div>
            </div>

            {/* ---- Payment Status ---- */}
            <div className="flex flex-col items-center justify-center gap-2">
              {/* Badge */}
              <span
                className={`text-sm font-semibold px-3 py-1 rounded-full w-24 text-center ${
                  booking.isPaid
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {booking.isPaid ? "Paid" : "Unpaid"}
              </span>

              {/* Pay Now Button */}
              {!booking.isPaid && (
                <button onClick={()=>handlePayment(booking._Id)} className="w-24 text-center px-4 py-1.5 text-xs font-medium 
                  border border-gray-300 rounded-full bg-blue-600 text-white 
                  hover:bg-blue-700 transition-all shadow-sm cursor-pointer">
                  Pay Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;
