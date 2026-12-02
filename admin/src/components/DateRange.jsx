import { DatePicker } from 'antd';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

const DateRange = ({ dateRange = [dayjs().subtract(6, 'day').startOf('day'), dayjs().endOf('day')], setDateRange }) => {
  const dateFilter = async (date, dateString) => {
    const localDate = [
      dayjs(new Date(dateString[0]).setHours(0, 0, 0)),
      dayjs(new Date(dateString[1]).setHours(23, 59, 59)),
    ];
    setDateRange(localDate);
  };

  return (
    <RangePicker
      value={dateRange}
      onChange={dateFilter}
      allowClear={false}
      ranges={{
        Today: [dayjs(), dayjs()],
        Yesterday: [dayjs().subtract(1, 'day'), dayjs().subtract(1, 'day')],
        'This Week': [dayjs().startOf('week'), dayjs().endOf('week')],
        'This Month': [dayjs().startOf('month'), dayjs().endOf('month')],
        'Last 3 Months': [dayjs().subtract(3, 'month').startOf('month'), dayjs().endOf('month')],
        'Last 6 Months': [dayjs().subtract(6, 'month').startOf('month'), dayjs().endOf('month')],
        'Last 1 Year': [dayjs().subtract(1, 'year').startOf('year'), dayjs().endOf('year')],
      }}
      style={{
        width: 250,
      }}
    />
  );
};

export default DateRange;
