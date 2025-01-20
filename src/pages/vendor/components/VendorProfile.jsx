import { Avatar, Card, Flex, Table, Image, Input, Button, Empty } from 'antd'
import React, { useEffect, useState } from 'react'
import { ProfileImageColumn } from '../../../components/common/Columns'

import { DollarOutlined } from '@ant-design/icons'
import VendorServiceTable from '../../../components/tables/VendorServiceTable'
import VendorProductTable from '../../../components/tables/VendorProductTable'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import StatusTag from '../../../components/StatusTag'
import dayjs from 'dayjs'
import api from '../../../services/apiServices'

const VendorProfile = () => {
    const params = useParams()
    const navigate = useNavigate()
    const [vendorProfile, setVendorProfile] = useState({})

    useEffect(() => {
        handleGetKycProfile()
    }, [params?.id])

    const handleGetKycProfile = () => {
        api.get(`/vendor/${params?.id}`).then((res) => {
            setVendorProfile(res.data.data)
        })
    }

    return (
        <Flex
            vertical
            gap={16}>
            <Card style={{ borderColor: '#d9d9d9' }}>
                <Flex
                    gap={50}
                    style={{ width: '100%' }}>
                    <Avatar
                        src={vendorProfile?.selfieImage}
                        style={{ height: 150, width: 150 }}
                        shape="square"
                    />
                    <Flex
                        justify="space-between"
                        style={{ width: '100%', flexWrap: 'wrap' }}
                        gap={30}>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Full Name</span>
                            <span>{vendorProfile?.firstName + ' ' + vendorProfile?.middleName + ' ' + vendorProfile?.lastName}</span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Email</span>
                            <span>{vendorProfile?.email}</span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Phone</span>
                            <span>{vendorProfile?.phoneNumber}</span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Address</span>
                            <span>
                                {vendorProfile?.addressLine1 && <span>{vendorProfile?.addressLine1} </span>}
                                {vendorProfile?.addressLine2 && <span>{vendorProfile?.addressLine2} </span>}
                                {vendorProfile?.city && <span>{vendorProfile?.city}, </span>}
                                {vendorProfile?.state && <span>{vendorProfile?.state}, </span>}
                                {vendorProfile?.country && <span>{vendorProfile?.country}, </span>}
                                {vendorProfile?.zipCode && <span>{vendorProfile?.zipCode} </span>}
                            </span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Date of joining</span>
                            <div>{dayjs(vendorProfile?.createdAt).format('DD-MM-YYYY')}</div>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Status</span>
                            <StatusTag status={vendorProfile?.isVerified ? 'verified' : 'unverified'} />
                        </Flex>
                    </Flex>
                </Flex>
            </Card>
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: 16
                }}>
                <Card
                    className="w-full"
                    style={{ borderColor: '#d9d9d9' }}>
                    <div className="text-[#252C58] w-full">
                        <div className="flex items-center justify-between w-full">
                            <span className="text-[16px] font-bold">Total Earning</span>
                            <div className="h-10 w-10 rounded-lg bg-[#26A0FC] flex items-center justify-center text-white">
                                <DollarOutlined style={{ fontSize: 20 }} />
                            </div>
                        </div>
                        <span className=" font-medium text-[18px]">34</span>
                    </div>
                </Card>
                <Card
                    className="w-full"
                    style={{ borderColor: '#d9d9d9' }}>
                    <div className="text-[#252C58] w-full">
                        <div className="flex items-center justify-between w-full">
                            <span className="text-[16px] font-bold">Total Earning</span>
                            <div className="h-10 w-10 rounded-lg bg-[#26A0FC] flex items-center justify-center text-white">
                                <DollarOutlined style={{ fontSize: 20 }} />
                            </div>
                        </div>
                        <span className=" font-medium text-[18px]">34</span>
                    </div>
                </Card>

                <Card
                    vertical
                    justify="space-between"
                    gap={8}
                    style={{ border: '1px solid #d9d9d9', padding: 8 }}
                    bodyStyle={{ padding: 0 }}>
                    <Flex
                        vertical
                        justify="space-between"
                        gap={8}>
                        <Input placeholder="Lead per cost" />
                        <Input placeholder="Minimum balance required" />
                        <Button
                            type="primary"
                            style={{ width: 'fit-content' }}>
                            Save
                        </Button>
                    </Flex>
                </Card>
                <Card
                    bodyStyle={{ padding: 0 }}
                    // title="Vendor ID Card"
                    size="small"
                    style={{
                        borderColor: '#d9d9d9',
                        width: '100%',
                        height: 150,
                        overflow: 'hidden'
                    }}>
                    {vendorProfile?.documentImage ? (
                        <Image
                            src={vendorProfile?.documentImage}
                            style={{
                                width: '100%',
                                // height: 120,
                                objectFit: 'contain'
                            }}
                            children="Vendor ID Card"
                        />
                    ) : (
                        <Empty />
                    )}
                </Card>
            </div>

            <VendorServiceTable />
        </Flex>
    )
}

export default VendorProfile
