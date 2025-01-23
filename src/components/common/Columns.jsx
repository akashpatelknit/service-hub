import dayjs from 'dayjs'
import StatusTag from '../StatusTag'
import { Flex } from 'antd'

const DateColumn = () => ({
    title: 'Date & Time',
    dataIndex: 'createdAt',
    width: '8%',
    render: (createdAt) => (
        <>
            <div>{dayjs(createdAt).format('DD-MM-YYYY')}</div>
            <div>{dayjs(createdAt).format('hh:mm A')}</div>
        </>
    )
})

const OrderNumberColumn = () => ({
    title: 'Order Number',
    dataIndex: 'orderNumber'
})

const AmountColumn = () => ({
    title: 'Amount',
    dataIndex: 'price'
})

const StatusColumn = (title = 'Status', dataIndex = 'status') => ({
    title: `${title}`,
    dataIndex: `${dataIndex}`
    // render: (value) => <StatusTag status={value} />
})

const LocationColumn = () => ({
    title: 'Location',
    dataIndex: 'location'
})

const ProfileImageColumn = () => ({
    width: '5%',
    dataIndex: 'selfieImage',
    render: (value) => (
        <img
            src={value}
            style={{
                width: 40,
                height: 40,
                borderRadius: '50%'
            }}
        />
    )
})

const PhoneNoColumn = () => ({
    title: 'Phone Number',
    dataIndex: 'phoneNumber'
})

const VendorNameColumn = (title = 'Vendor Name') => ({
    title: `${title}`,
    dataIndex: 'vendorName',
    render: (_, record) => (
        <>
            {record?.firstName && <span>{record?.firstName} </span>}
            {record?.middleName != undefined && <span>{record?.middleName} </span>}
            {record?.lastName && <span>{record?.lastName}</span>}
            <Flex gap={5}>
                {record?.email && <span>{record?.email}</span>}
                <StatusTag status={record?.isEmailVerified ? 'verified' : 'unverified'} />
            </Flex>
            <Flex gap={5}>
                {record?.phoneNumber && <span>{record?.phoneNumber}</span>}
                <StatusTag status={record?.isMobileVerified ? 'verified' : 'unverified'} />
            </Flex>
        </>
    )
})

const UserNameColumn = () => ({
    title: 'User Name',
    dataIndex: 'userName'
})

const AddressColumn = () => ({
    title: 'Address',
    dataIndex: 'address',
    width: '20%',
    render: (_, { address }) => (
        <>
            {address?.line1 && <span>{address?.line1} </span>}
            {address?.line2 && <span>{address?.line2} </span>}
            {address?.city && <span>{address?.city}, </span>}
            {address?.state && <span>{address?.state}, </span>}
            {address?.country && <span>{address?.country}, </span>}
            {address?.postal && <span>{address?.postalCode} </span>}
        </>
    )
})

const ProductColumn = () => ({
    title: 'Product Name',
    dataIndex: 'name'
})

const ProductIDColumn = () => ({
    title: 'Product ID',
    dataIndex: '_id'
})

const ProductCategoryColumn = (productCategory = []) => ({
    title: 'Category',
    dataIndex: 'category',
    key: 'category',
    filters: productCategory.map((category) => ({ text: category.name, value: category.name })),
    onFilter: (value, record) => record.category.includes(value),
    width: '20%',
    render: (value) => value?.name
})

const StockColumn = () => ({
    title: 'Stock',
    dataIndex: 'inventoryCount',
    key: 'stock',
    sorter: true,
    width: '10%'
})

const BrandColumn = () => ({ title: 'Brand', dataIndex: 'brand', key: 'brand', width: '15%' })

const ProductImageColumn = () => ({
    width: '5%',
    dataIndex: 'productImages',
    render: (value) => (
        <img
            src={value[0]?.url}
            style={{
                width: 40,
                height: 40,
                borderRadius: '50%'
            }}
        />
    )
})

const PaymentStatusColumn = () => ({
    title: 'Payment Status',
    dataIndex: 'paymentStatus'
})

const CommonColumns = (title, dataIndex) => ({
    title,
    dataIndex
})

const AvatarColumn = (dataIndex) => ({
    width: '5%',
    dataIndex: `${dataIndex}`,
    render: (value) => (
        <img
            src={value}
            style={{
                width: 40,
                height: 40,
                borderRadius: '50%'
            }}
        />
    )
})

export {
    AddressColumn,
    UserNameColumn,
    DateColumn,
    OrderNumberColumn,
    ProductColumn,
    AmountColumn,
    StatusColumn,
    LocationColumn,
    ProfileImageColumn,
    PhoneNoColumn,
    VendorNameColumn,
    ProductIDColumn,
    ProductCategoryColumn,
    StockColumn,
    BrandColumn,
    ProductImageColumn,
    PaymentStatusColumn,
    CommonColumns,
    AvatarColumn
}
