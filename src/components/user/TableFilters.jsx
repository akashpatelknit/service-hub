import React from 'react';
import { Input, Select, DatePicker, Button, Row, Col } from 'antd';
import { BiSearch, BiFilter } from 'react-icons/bi';
import { FILTER_OPTIONS } from '../../constants/userTableConfig';

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;

export const TableFilters = ({ filters, onFiltersChange }) => (
  <Row gutter={[16, 16]} align="middle">
    <Col xs={24} sm={12} md={8} lg={6}>
      <Search
        placeholder="Search users..."
        value={filters.search}
        onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
        prefix={<BiSearch />}
        allowClear
      />
    </Col>
    <Col xs={12} sm={6} md={4} lg={3}>
      <Select
        placeholder="Verification"
        style={{ width: '100%' }}
        value={filters.verification}
        onChange={(value) => onFiltersChange({ ...filters, verification: value })}
      >
        {FILTER_OPTIONS.verification.map((option) => (
          <Option key={option.value} value={option.value}>
            {option.label}
          </Option>
        ))}
      </Select>
    </Col>
    <Col xs={12} sm={6} md={4} lg={3}>
      <Select
        placeholder="Membership"
        style={{ width: '100%' }}
        value={filters.role}
        onChange={(value) => onFiltersChange({ ...filters, role: value })}
      >
        {FILTER_OPTIONS.membership.map((option) => (
          <Option key={option.value} value={option.value}>
            {option.label}
          </Option>
        ))}
      </Select>
    </Col>
    <Col xs={24} sm={12} md={8} lg={6}>
      <RangePicker
        style={{ width: '100%' }}
        placeholder={['Join Date From', 'Join Date To']}
        value={filters.dateRange}
        onChange={(dates) => onFiltersChange({ ...filters, dateRange: dates })}
      />
    </Col>
    <Col xs={24} sm={12} md={4} lg={3}>
      <Button icon={<BiFilter />} style={{ width: '100%' }} className="flex items-center justify-center">
        Advanced
      </Button>
    </Col>
  </Row>
);

export default TableFilters;
