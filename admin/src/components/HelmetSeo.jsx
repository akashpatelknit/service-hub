import { Helmet } from 'react-helmet-async';

const HelmetSeo = ({ title, description }) => {
  return (
    <Helmet>
      <title>{title} | ServiceHub</title>
      <meta name="description" content={description} />
    </Helmet>
  );
};

export default HelmetSeo;
