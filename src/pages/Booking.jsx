import ServicePerformanceCard from '@/components/ServicePerformanceCard';
import BookingContainer from '@/containers/BookingContainer';

const Booking = ({ bookingType }) => {
  return (
    <div className="flex flex-col gap-4">
      <ServicePerformanceCard />
      <BookingContainer bookingType={bookingType} />
    </div>
  );
};

export default Booking;
