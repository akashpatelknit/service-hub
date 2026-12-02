import React from 'react';
import Transaction from '../features/Dashboard/Transactions';
import HelmetSeo from '@/components/HelmetSeo';

const Transactions = () => {
  return (
    <div>
      <HelmetSeo title="Transactions" description="View and manage all transactions" />
      <Transaction />
    </div>
  );
};

export default Transactions;
