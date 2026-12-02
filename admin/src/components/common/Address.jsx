import React from 'react';

const Address = ({ address }) => {
  return (
    <span>
      {address?.line1 && <span>{address?.line1} </span>}
      {address?.line2 && <span>{address?.line2} </span>}
      {address?.street && <span>{address?.street}, </span>}
      {address?.city && <span>{address?.city}, </span>}
      {address?.state && <span>{address?.state}, </span>}
      {address?.country && <span>{address?.country}, </span>}
      {address?.postal && <span>{address?.postalCode} </span>}
    </span>
  );
};

export default Address;
