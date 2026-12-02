import React, { useEffect, useState } from 'react';
import { fetchAllTransactions } from '../apis';
import dayjs from 'dayjs';
import TransactionsTable from '../../../../components/transactions/TransactionTable';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState([
    dayjs(new Date().setHours(0, 0, 0)),
    dayjs(new Date().setHours(23, 59, 59)),
  ]);

  useEffect(() => {
    setLoading(true);
    fetchAllTransactions(setTransactions).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <TransactionsTable tableData={transactions} loading={loading} dateRange={dateRange} setDateRange={setDateRange} />
    </>
  );
};

export default Transactions;
