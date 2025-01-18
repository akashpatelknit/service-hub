import React from 'react'
import Icon from '../../lib/Icon'
import { Button, Card, Flex, DatePicker } from 'antd'

import { CircleDollarSign, LayoutList, PackageSearch, Store } from 'lucide-react'

const { RangePicker } = DatePicker

const Stats = () => {
    return (
        <>
            <Flex
                justify="space-between"
                align="center">
                <span className="text-[#252C58] text-[18px] font-semibold">Overview</span>
                <RangePicker />
            </Flex>
            <div className="flex gap-4 items-center mt-2">{renderStatCards()}</div>
        </>
    )
}

const renderStatCards = () => {
    const statCardsData = [
        {
            title: 'Total Earnings',
            color: '#1DA100',
            iconType: <CircleDollarSign />
        },
        {
            title: 'Daily Orders',
            iconType: <PackageSearch />,
            color: '#FF0000'
        },
        {
            title: 'Total Products',
            color: '#252C58',
            iconType: <LayoutList />
        },
        {
            title: 'All Vendors',
            color: '#252C58',
            iconType: <Store />
        }
    ]

    return statCardsData.map(({ title, color, iconType }, index) => (
        <React.Fragment key={index}>
            <StatCard
                key={title}
                title={title}
                color={color}
                icon={iconType}
            />
        </React.Fragment>
    ))
}

const StatCard = ({ title, color, icon }) => {
    return (
        <Card
            className="w-full"
            style={{ borderColor: '#d9d9d9' }}>
            <div className="text-[#252C58] w-full">
                <div className="flex items-center justify-between w-full">
                    <span className="text-[16px] font-bold">{title}</span>
                    <div className="h-10 w-10 rounded-lg bg-[#26A0FC] flex items-center justify-center text-white">{icon}</div>
                </div>
                <span className=" font-medium text-[18px]">34</span>
            </div>
        </Card>
    )
}

export default Stats
