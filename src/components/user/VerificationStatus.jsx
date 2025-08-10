import React from 'react';
import { Badge, Tag, Tooltip, Space } from 'antd';
import { FiMail, FiSmartphone } from 'react-icons/fi';
import { MdOutlineVerified, MdOutlineWarning } from 'react-icons/md';

const VerificationStatus = ({ user }) => {
  const getVerificationBadges = () => {
    const badges = [];

    if (user.isEmailVerified) {
      badges.push(
        <Tooltip title="Email Verified" key="email">
          <Badge status="success" />
          <FiMail className="text-green-600" size={14} />
        </Tooltip>
      );
    } else {
      badges.push(
        <Tooltip title="Email Not Verified" key="email">
          <Badge status="error" />
          <FiMail className="text-red-600" size={14} />
        </Tooltip>
      );
    }

    if (user.isMobileVerified) {
      badges.push(
        <Tooltip title="Mobile Verified" key="mobile">
          <Badge status="success" />
          <FiSmartphone className="text-green-600" size={14} />
        </Tooltip>
      );
    } else {
      badges.push(
        <Tooltip title="Mobile Not Verified" key="mobile">
          <Badge status="error" />
          <FiSmartphone className="text-red-600" size={14} />
        </Tooltip>
      );
    }

    return badges;
  };

  return (
    <div className="space-y-2">
      <Space size={4}>{getVerificationBadges()}</Space>
      <div>
        {user.isVerified ? (
          <Tag color="success" className="text-xs">
            <MdOutlineVerified size={12} className="mr-1" />
            Verified
          </Tag>
        ) : (
          <Tag color="warning" className="text-xs">
            <MdOutlineWarning size={12} className="mr-1" />
            Pending
          </Tag>
        )}
      </div>
    </div>
  );
};

export default VerificationStatus;
