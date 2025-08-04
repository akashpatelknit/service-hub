import React, { useEffect, useState } from 'react';
import RequestedServiceTable from '../../../components/services/RequestedServiceTable';
import { useAllServiceRequests } from '../../../hooks/queries/useServiceTemplate';

const RequestedService = () => {
  const { data, isLoading } = useAllServiceRequests();
  const services = data?.requests || [];

  return (
    <div>
      <RequestedServiceTable tableData={services} />
    </div>
  );
};

export default RequestedService;
