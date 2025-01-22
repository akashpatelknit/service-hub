import { Avatar, Card, Flex, Table, Image, Input, Button } from 'antd'
import React, { useEffect, useState } from 'react'
import { ProfileImageColumn } from '../../../components/common/Columns'

import { DollarOutlined } from '@ant-design/icons'
import VendorServiceTable from '../../../components/tables/VendorServiceTable'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import StatusTag from '../../../components/StatusTag'
import dayjs from 'dayjs'
import UserOrderTable from './UserOrderTable'
import OrderTable from '../../../components/tables/OrderTable'
import api from '../../../services/apiServices'

const UserProfile = () => {
    const params = useParams()
    const navigate = useNavigate()
    const [userProfile, setUserProfile] = useState({})

    useEffect(() => {
        handleGetuserProfile()
    }, [])

    const handleGetuserProfile = () => {
        api.get(`/admin/user/${params?.id}`).then((res) => {
            setUserProfile(res.data.data)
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
                        src={userProfile?.selfieImage}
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
                            <span>
                                {userProfile?.firstName} {userProfile?.middleName} {userProfile?.lastName}
                            </span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Email</span>
                            <span>{userProfile?.email}</span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Phone</span>
                            <span>{userProfile?.phoneNumber}</span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Address</span>
                            <span>
                                {userProfile?.addressLine1 && <span>{userProfile?.addressLine1} </span>}
                                {userProfile?.addressLine2 && <span>{userProfile?.addressLine2} </span>}
                                {userProfile?.city && <span>{userProfile?.city}, </span>}
                                {userProfile?.state && <span>{userProfile?.state}, </span>}
                                {userProfile?.country && <span>{userProfile?.country}, </span>}
                                {userProfile?.zipCode && <span>{userProfile?.zipCode} </span>}
                            </span>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Date of joining</span>
                            <div>{dayjs(userProfile?.createdAt).format('DD-MM-YYYY')}</div>
                        </Flex>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Status</span>
                            <StatusTag status={userProfile?.status} />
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
            <UserOrderTable />
        </Flex>
    )
}

export default UserProfile
