import BookingContainer from '@/containers/BookingContainer';
import { Helmet } from 'react-helmet-async';

const Booking = ({ bookingType }) => {
  return (
    <div className="flex flex-col gap-4">
      <Helmet>
        <title> Bookings | Homekrew</title>
        <meta name="description" content={`Viewing ${bookingType} bookings`} />
      </Helmet>
      <BookingContainer bookingType={bookingType} />
    </div>
  );
};

export default Booking;
