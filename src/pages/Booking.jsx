import HelmetSeo from '@/components/HelmetSeo';
import BookingContainer from '@/containers/BookingContainer';

const Booking = ({ bookingType }) => {
  return (
    <div className="flex flex-col gap-4">
      <HelmetSeo title={`Bookings - ${bookingType}`} description={`Viewing ${bookingType} bookings`} />
      <BookingContainer bookingType={bookingType} />
    </div>
  );
};

export default Booking;
