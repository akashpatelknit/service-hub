import {
  HomeOutlined,
  TrophyOutlined,
  BellOutlined,
  TagOutlined,
  EyeOutlined,
  GlobalOutlined,
  LinkOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';

const bannerTypes = [
  { value: 'main_banner', label: 'Main Banner', icon: <HomeOutlined />, color: 'blue' },
  { value: 'promotional', label: 'Promotional', icon: <TrophyOutlined />, color: 'red' },
  { value: 'announcement', label: 'Announcement', icon: <BellOutlined />, color: 'orange' },
  { value: 'category', label: 'Category', icon: <TagOutlined />, color: 'green' },
];

const clickActionTypes = [
  { value: 'none', label: 'No Action', icon: <EyeOutlined /> },
  { value: 'external_link', label: 'External Link', icon: <GlobalOutlined /> },
  { value: 'internal_navigation', label: 'Internal Navigation', icon: <LinkOutlined /> },
  { value: 'product', label: 'Product Page', icon: <ShoppingOutlined /> },
  { value: 'category', label: 'Category Page', icon: <TagOutlined /> },
];

const userTypes = [
  { value: 'all', label: 'All Users' },
  { value: 'new_user', label: 'New Users' },
  { value: 'premium', label: 'Premium Users' },
  { value: 'regular', label: 'Regular Users' },
];

const indianCities = [
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Chennai',
  'Kolkata',
  'Hyderabad',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Surat',
  'Lucknow',
  'Kanpur',
  'Nagpur',
  'Indore',
  'Thane',
  'Bhopal',
  'Visakhapatnam',
  'Pimpri-Chinchwad',
];

export { bannerTypes, clickActionTypes, userTypes, indianCities };
