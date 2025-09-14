import { ENDPOINTS } from '@/apis/endpoints';
import DataTable from '@/components/table/DataTable';
import useBookingContainer from '@/hooks/booking/useBookingContainer';
import { useDataFetch } from '@/hooks/useData';

const BookingContainer = () => {
  const { columns } = useBookingContainer();
  const { data } = useDataFetch(ENDPOINTS.BOOKINGS.INDEX);

  const tableData = data?.bookings || [];

  console.log('Booking data', data);
  return (
    <div>
      <DataTable columns={columns} tableData={tableData} />
    </div>
  );
};

export default BookingContainer;
