import { Avatar, Button, Card, Flex, message, Table } from 'antd'
import TextArea from 'antd/es/input/TextArea'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import StatusTag from '../../../../../../components/StatusTag'
import dayjs from 'dayjs'

import { LeftOutlined } from '@ant-design/icons'
import api from '../../../../../../services/apiServices'
import Address from '../../../../../../components/common/Address'
import { useVendorStore } from '../../../store'
import { fetchKycsById, updateKyc, updateKycStatus } from '../../../apis'

const KYCProfile = () => {
    const params = useParams()
    const navigate = useNavigate()
    const [reason, setReason] = useState('')
    const { kycProfile, setKycProfile } = useVendorStore()

    useEffect(() => {
        fetchKycsById(params?.id, setKycProfile)
    }, [params?.id])

    const handleApprove = () => {
        updateKycStatus(params?.id, {
            kycStatus: 'approved'
        }).then((res) => {
            message.success('KYC approved')
            fetchKycsById(params?.id, setKycProfile)
        })
    }

    const handleReject = () => {
        updateKycStatus(params?.id, {
            kycStatus: 'rejected',
            reason
        }).then((res) => {
            message.success('Kyc rejected')
            fetchKycsById(params?.id, setKycProfile)
            setReason('')
        })
    }

    return (
        <Flex
            vertical
            gap={16}>
            <Button
                icon={<LeftOutlined />}
                className="w-fit"
                onClick={() => navigate(-1)}>
                Back
            </Button>
            <Card
                title="Vendor Profile"
                style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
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
                            <span>
                                {kycProfile?.firstName} {kycProfile?.middleName} {kycProfile?.lastName}
                            </span>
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
                            <Address address={kycProfile?.address} />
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
                            <StatusTag status={kycProfile?.kycStatus} />
                        </Flex>
                    </Flex>
                </Flex>
            </Card>
            <Card
                title="Service Details"
                style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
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
                        {/* <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Service Name</span>
                            <span>{kycProfile?.firstName + ' ' + kycProfile?.middleName + ' ' + kycProfile?.lastName}</span>
                        </Flex> */}
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Service Category</span>
                            <span>{kycProfile?.email}</span>
                        </Flex>
                        {/* <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Price</span>
                            <span>{kycProfile?.phoneNumber}</span>
                        </Flex> */}
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500, minWidth: 300 }}>Radius</span>
                            <span>{kycProfile?.phoneNumber}</span>
                        </Flex>
                    </Flex>
                </Flex>
            </Card>
            <Card
                title="Documents"
                style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
                <Flex
                    gap={50}
                    style={{ width: '100%' }}>
                    <div style={{ flex: 1 }}>
                        <img
                            src={kycProfile?.documentImage}
                            style={{
                                width: '100%',
                                height: 300,
                                borderRadius: 10,
                                objectFit: 'cover'
                            }}
                        />
                    </div>
                    <Flex
                        vertical
                        justify="flex-start"
                        style={{ flex: 1 }}>
                        <Flex
                            vertical
                            gap={8}>
                            <span style={{ fontWeight: 500 }}>Reason for Rejection</span>
                            <TextArea
                                rows={6}
                                placeholder="Enter the reason for rejection here..."
                                onChange={(e) => setReason(e.target.value)}
                            />
                        </Flex>
                        <Flex
                            style={{ width: '100%', marginTop: 30 }}
                            gap={16}>
                            <Button
                                type="primary"
                                size="large"
                                style={{ width: '100%' }}
                                onClick={handleApprove}>
                                Approve
                            </Button>
                            <Button
                                type="primary"
                                danger
                                size="large"
                                style={{ width: '100%' }}
                                onClick={handleReject}>
                                Reject
                            </Button>
                        </Flex>
                    </Flex>
                </Flex>
            </Card>
        </Flex>
    )
}

export default KYCProfile
