import React, { useEffect, useState } from 'react'
import { IoSettingsOutline } from 'react-icons/io5'
import { BiSearch } from 'react-icons/bi'
import Icon from '../../../lib/Icon'
import { Link, useNavigate } from 'react-router-dom'
import NotificationDrawer from '../../ui/notification'
import { AutoComplete, Avatar, Button, Flex, Input, message } from 'antd'

import { LogoutOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons'
import axios from 'axios'
import api from '../../../services/apiServices'

const Header = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState('')
    const [data, setData] = useState([])

    useEffect(() => {
        if (search.length > 3) {
            setTimeout(() => {
                handleGetVendor()
            }, 1000)
        } else {
            setData([])
        }
    }, [search])

    const handleGetVendor = async () => {
        axios
            .get(`/vendor`)
            .then((res) => {
                console.log(res.data)
                setData(res.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    const handdleLogout = () => {
        setLoading(true)
        api.get('/admin-auth/logout', { withCredentials: true })
            .then((res) => {
                localStorage.removeItem('accessToken')
                navigate('/login')
                message.success('Logout Successfully')
            })
            .catch((err) => {
                console.log(err)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <div className="h-[70px] w-full flex items-center px-5 border-b border-[#d9d9d9] fixed right-0 top-0 bg-white z-50">
            <div className="flex  items-center justify-between w-full">
                <div className="flex items-center gap-5 w-full">
                    <div className="flex items-center justify-center h-4 ml-3">
                        <img
                            src="/logo.svg"
                            alt=""
                        />
                    </div>
                    <AutoComplete
                        popupClassName="certain-category-search-dropdown"
                        popupMatchSelectWidth={500}
                        style={{
                            width: 350,
                            marginLeft: 20
                        }}
                        onSelect={(value) => console.log(value)}
                        options={data?.map((item) => ({
                            value: item.firstName,
                            label: (
                                <Flex
                                    vertical
                                    gap={8}
                                    style={{ width: 350 }}
                                    onClick={() => navigate(`/vendor/${item._id}`)}>
                                    <Flex gap={16}>
                                        <Avatar
                                            shape="square"
                                            src={item?.selfieImage}
                                            style={{
                                                width: 50,
                                                height: 50
                                            }}
                                        />
                                        <Flex
                                            vertical
                                            gap={5}>
                                            <span>
                                                {item.firstName} {item.lastName}
                                            </span>
                                            <span>{item.phoneNumber}</span>
                                        </Flex>
                                    </Flex>
                                </Flex>
                            )
                        }))}>
                        <Input.Search
                            placeholder="Search Vendor"
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </AutoComplete>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-3 mr-5">
                        <Avatar />
                        <Flex
                            vertical
                            gap={3}>
                            <span className="font-medium">MineSafe360</span>
                            <span className="text-sm text-[#8A8A8F]">MineSafe360@mail.com</span>
                        </Flex>
                    </div>
                    <NotificationDrawer />
                    <Button
                        size="large"
                        onClick={() => navigate('/settings')}
                        icon={<SettingOutlined style={{ fontSize: 18 }} />}
                    />

                    <Button
                        size="large"
                        onClick={handdleLogout}
                        icon={<LogoutOutlined style={{ fontSize: 18 }} />}
                    />
                </div>
            </div>
        </div>
    )
}

export default Header
