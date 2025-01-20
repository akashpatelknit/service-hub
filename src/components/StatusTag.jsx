import { Tag } from 'antd'

const StatusTag = ({ status }) => {
    return (
        <div>
            {status === 'pending' && <Tag color="orange">Pending</Tag>}
            {status === 'approved' && <Tag color="green">Approved</Tag>}
            {status === 'rejected' && <Tag color="red">Rejected</Tag>}
            {status === 'inactive' && <Tag color="blue">Inactive</Tag>}
            {status === 'active' && <Tag color="green">Active</Tag>}
            {status === 'completed' && <Tag color="green">Completed</Tag>}
            {status === 'incomplete' && <Tag color="red">Incomplete</Tag>}
            {status === 'cancelled' && <Tag color="red">Cancelled</Tag>}
            {status === 'processing' && <Tag color="blue">Processing</Tag>}
            {status === 'delivered' && <Tag color="green">Delivered</Tag>}
            {status === 'shipped' && <Tag color="blue">Shipped</Tag>}
            {status === 'draft' && <Tag color="blue">Draft</Tag>}
            {status === 'published' && <Tag color="green">Published</Tag>}
            {status === 'unpublished' && <Tag color="red">Unpublished</Tag>}
            {status === 'verified' && <Tag color="green">Verified</Tag>}
            {status === 'unverified' && <Tag color="red">Unverified</Tag>}
        </div>
    )
}

export default StatusTag
