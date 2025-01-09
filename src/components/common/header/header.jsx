import React from 'react'
import { FaRegBell } from 'react-icons/fa'
import { IoSettingsOutline } from 'react-icons/io5'
import { BiSearch } from 'react-icons/bi'
import Icon from '../../../lib/Icon'
import { logo } from '../../../assets'
import { Link } from 'react-router-dom'
import NotificationDrawer from '../../ui/notification'
import { Flex } from 'antd'

const Header = () => {
    return (
        <div className="h-[90px] w-full flex items-center px-5">
            <div className="flex  items-center justify-between w-full">
                <div className="flex items-center gap-5">
                    <div className="input input-bordered flex items-center gap-2 rounded-full max-w-[300px] w-full relative">
                        <input
                            type="text"
                            className="grow rounded-full outline-none bg-cardbg py-3 px-5 pl-9 border"
                            placeholder="Search"
                        />
                        <BiSearch
                            className=" absolute left-2 text-[#8A8A8F]"
                            size={18}
                        />
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="h-12 flex items-center justify-between bg-cardbg rounded-full gap-5 border">
                        <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center ml-2">
                            <Icon type="message" />
                        </div>{' '}
                        <span className="mr-5">Help</span>
                    </div>
                    <NotificationDrawer />
                    <Link
                        to="/settings"
                        className="h-12 w-12 flex items-center justify-center bg-cardbg rounded-full border">
                        <IoSettingsOutline
                            size={20}
                            className="text-[#8A8A8F]"
                        />
                    </Link>
                    <div className="flex items-center gap-3 ml-5">
                        <div className="h-12 w-12 rounded-full bg-cardbg"></div>
                        <Flex
                            vertical
                            gap={3}>
                            <span className="font-medium">MineSafe360</span>
                            <span className="text-sm text-[#8A8A8F]">MineSafe360@mail.com</span>
                        </Flex>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header
