import { ActivitySquare, BadgeDollarSignIcon } from 'lucide-react';
import { LiaProductHunt } from 'react-icons/lia';
import { PiWarning } from 'react-icons/pi';
import { ShoppingOutlined, DollarOutlined, WarningOutlined } from '@ant-design/icons';

export const productStats = [
  {
    id: 'totalProducts',
    title: 'Total Products',
    value: 100,
    icon: ShoppingOutlined,
    color: 'blue',
    growth: 15.2,
  },
  {
    id: 'totalSales',
    title: 'Total Sales',
    value: 100,
    icon: DollarOutlined,
    color: 'green',
    growth: 12.5,
  },
  {
    id: 'activeProducts',
    title: 'Active Products',
    value: 100,
    icon: ActivitySquare,
    color: 'purple',
    growth: 3.8,
  },
  {
    id: 'lowStockProducts',
    title: 'Low Stock Alert',
    value: 100,
    icon: WarningOutlined,
    color: 'red',
    growth: 3.8,
  },
];
