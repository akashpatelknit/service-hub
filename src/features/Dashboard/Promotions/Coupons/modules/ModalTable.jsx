import { Modal, Table } from 'antd'
import React, { useEffect, useState } from 'react'
import { fetchCouponProducts, fetchCouponServices } from '../apis'

const ModalTable = ({ modalVisible, setModalVisible, columns, couponType, selectedItems, setSelectedItems }) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const selectedRowKeys = selectedItems.map((item) => item._id)
    useEffect(() => {
        if (modalVisible) {
            if (couponType === 'Product') {
                setLoading(true)
                fetchCouponProducts(setData).finally(() => setLoading(false))
            } else {
                setLoading(true)
                fetchCouponServices(setData).finally(() => setLoading(false))
            }
        }
    }, [couponType, modalVisible])

    const onSelectChange = (selectedRowKeys, selectedRows) => {
        setSelectedItems(selectedRows)
    }

    return (
        <Modal
            title={`Select ${couponType === 'Product' ? 'Products' : 'Services'}`}
            open={modalVisible}
            onCancel={() => setModalVisible(false)}
            onOk={() => setModalVisible(false)}
            centered
            width={700}
            footer={null}
            styles={{
                header: { padding: '0 16px' },
                body: { padding: 0 },
                footer: { padding: '0 16px' }
            }}>
            <Table
                rowSelection={{
                    type: 'checkbox',
                    selectedRowKeys,
                    onChange: onSelectChange
                }}
                columns={[
                    { title: 'Name', dataIndex: 'name', key: 'name' },
                    { title: 'Price', dataIndex: 'price', key: 'price' }
                ]}
                dataSource={data}
                rowKey="_id"
                bordered
                loading={loading}
            />
        </Modal>
    )
}

export default ModalTable
