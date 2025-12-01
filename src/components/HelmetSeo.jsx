import { Helmet } from 'react-helmet-async';

const HelmetSeo = ({ title, description }) => {
  return (
    <Helmet>
      <title>{title} | Homekrew</title>
      <meta name="description" content={description} />
    </Helmet>
  );
};

export default HelmetSeo;
