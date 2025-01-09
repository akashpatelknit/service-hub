import { Avatar, Card, Flex, Table, Image, Input, Button } from 'antd'
import React, { useEffect, useState } from 'react'
import { ProfileImageColumn } from '../../../components/common/Columns'

import { DollarOutlined } from '@ant-design/icons'
import VendorServiceTable from '../../../components/tables/VendorServiceTable'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import StatusTag from '../../../components/StatusTag'
import dayjs from 'dayjs'

const UserProfile = () => {
    const params = useParams()
    const navigate = useNavigate()
    const [kycProfile, setKycProfile] = useState({})

    useEffect(() => {
        handleGetKycProfile()
    }, [])

    const handleGetKycProfile = () => {
        axios.get(`/vendor/vendor-kyc/${params?.id}`).then((res) => {
            console.log(res.data)
            setKycProfile(res.data)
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
                        src={kycProfile?.selfieImage}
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
                            <span>{kycProfile?.firstName + ' ' + kycProfile?.middleName + ' ' + kycProfile?.lastName}</span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Email</span>
                            <span>{kycProfile?.email}</span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Phone</span>
                            <span>{kycProfile?.phoneNumber}</span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Address</span>
                            <span>
                                {kycProfile?.addressLine1 && <span>{kycProfile?.addressLine1} </span>}
                                {kycProfile?.addressLine2 && <span>{kycProfile?.addressLine2} </span>}
                                {kycProfile?.city && <span>{kycProfile?.city}, </span>}
                                {kycProfile?.state && <span>{kycProfile?.state}, </span>}
                                {kycProfile?.country && <span>{kycProfile?.country}, </span>}
                                {kycProfile?.zipCode && <span>{kycProfile?.zipCode} </span>}
                            </span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Date of joining</span>
                            <div>{dayjs(kycProfile?.createdAt).format('DD-MM-YYYY')}</div>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Status</span>
                            <StatusTag status={kycProfile?.status} />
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
            </div>
            <VendorServiceTable />
        </Flex>
    )
}

export default UserProfile
