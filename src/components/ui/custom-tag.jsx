import { Tag } from 'antd'

const CustomTag = ({ color, children }) => {
    return (
        <Tag
            color={color === 'blue' ? 'green' : 'red'}
            bordered={false}
            className="font-lexend px-2 py-[2px]">
            {children}
        </Tag>
    )
}

export default CustomTag
