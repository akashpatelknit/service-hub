import React, { useState } from 'react';
import { Avatar, Card, Flex, Image, Input, Button, Empty } from 'antd';

import { DollarOutlined, WalletOutlined } from '@ant-design/icons';
import { ShoppingCart } from 'lucide-react';

const Stats = ({ wallet, totalBooking, loading }) => {
  const [edit, setEdit] = useState(true);
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 16,
      }}
    >
      <Card className="w-full" style={{ borderColor: '#d9d9d9' }} loading={loading}>
        <div className="text-[#252C58] w-full">
          <div className="flex items-center justify-between w-full">
            <span className="text-[16px] font-bold">Total Earning</span>
            <div className="h-10 w-10 rounded-lg bg-[#26A0FC] flex items-center justify-center text-white">
              <DollarOutlined style={{ fontSize: 20 }} />
            </div>
          </div>
          <span className=" font-medium text-[18px]">0</span>
        </div>
      </Card>
      <Card className="w-full" style={{ borderColor: '#d9d9d9' }} loading={loading}>
        <div className="text-[#252C58] w-full">
          <div className="flex items-center justify-between w-full">
            <span className="text-[16px] font-bold">Total Bookings</span>
            <div className="h-10 w-10 rounded-lg bg-[#26A0FC] flex items-center justify-center text-white">
              <ShoppingCart style={{ fontSize: 20 }} />
            </div>
          </div>
          <span className=" font-medium text-[18px]">{totalBooking}</span>
        </div>
      </Card>
      <Card className="w-full" style={{ borderColor: '#d9d9d9' }} loading={loading}>
        <div className="text-[#252C58] w-full">
          <div className="flex items-center justify-between w-full">
            <span className="text-[16px] font-bold">Wallet Balance</span>
            <div className="h-10 w-10 rounded-lg bg-[#26A0FC] flex items-center justify-center text-white">
              <WalletOutlined style={{ fontSize: 20 }} />
            </div>
          </div>
          <span className=" font-medium text-[18px]">₹ {wallet?.balance}</span>
        </div>
      </Card>
      <Card
        vertical
        justify="space-between"
        gap={8}
        style={{ border: '1px solid #d9d9d9', padding: 8 }}
        styles={{ body: { padding: 0 } }}
        loading={loading}
      >
        <Flex vertical justify="space-between" gap={8}>
          <Input placeholder="Lead per cost" disabled={edit} />
          <Input placeholder="Minimum balance required" disabled={edit} />
          {edit ? (
            <Button type="primary" style={{ width: 'fit-content' }} onClick={() => setEdit(false)}>
              Edit
            </Button>
          ) : (
            <Button type="primary" style={{ width: 'fit-content' }} onClick={() => setEdit(true)}>
              Save
            </Button>
          )}
        </Flex>
      </Card>
    </div>
  );
};

export default Stats;
