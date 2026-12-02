import { Flex, Tag } from 'antd';
import { CornerRightDown } from 'lucide-react';

const CategoryTagList = ({ record }) => {
  return (
    <Flex vertical gap={3}>
      {/* Category */}
      {record?.category?.name && (
        <Flex align="center" gap={4}>
          <Tag color="blue" className="w-fit">
            {record?.category.name}
          </Tag>
          {(record.subCategory?.name || record.childCategory?.name) && <CornerRightDown size={18} />}
        </Flex>
      )}

      {/* Subcategory */}
      {record?.subCategory?.name && (
        <Flex align="center" gap={4}>
          <Tag color="green" className="w-fit">
            {record.subCategory.name}
          </Tag>
          {record.childCategory?.name && <CornerRightDown size={18} />}
        </Flex>
      )}

      {/* Child Category */}
      {record?.childCategory?.name && (
        <Flex align="center">
          <Tag color="purple" className="w-fit">
            {record.childCategory.name}
          </Tag>
        </Flex>
      )}
    </Flex>
  );
};

export default CategoryTagList;
