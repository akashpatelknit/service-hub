export const getName = (data) => {
  return `${data?.firstName ?? ''} ${data?.middleName ?? ''} ${data?.lastName ?? ''}`;
};
