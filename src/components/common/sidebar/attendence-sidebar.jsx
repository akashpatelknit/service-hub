import { Link, useMatch, useResolvedPath } from 'react-router-dom'

import AlertIcon from '../../../assets/sidebar/Alert'
import React from 'react'
import { cn } from '../../../lib/utils'

const Sidebar = () => {
    const navItems = [
        {
            id: 1,
            to: '/',
            title: 'Home',
            icon: <AlertIcon type="dashboard" />
        },
        {
            id: 2,
            to: '/files',
            title: 'Files',
            icon: <AlertIcon type="users" />
        }
    ]

    return (
        <div className="fixed w-20 min-h-screen bg-[#f9f9f9] border-r">
            <div className="flex h-full w-full items-center flex-col justify-center min-h-screen">
                <div className="flex flex-col gap-7">
                    {navItems.map((item) => (
                        <CustomLink
                            key={item.id}
                            to={item.to}
                            title={item.title}
                            icon={item.icon}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Sidebar

// eslint-disable-next-line react/prop-types
function CustomLink({ to, icon, title }) {
    const resolvedPath = useResolvedPath(to)
    const isActive = useMatch({ path: resolvedPath.pathname, end: true })

    return (
        <div className="text-center">
            <Link
                to={to}
                className="w-full flex justify-center flex-col items-center">
                <span
                    className={cn(
                        'flex items-center justify-center rounded-lg font-bold',
                        isActive ? 'bg-gradient-to-r from-green-600 to-lime-400 hover:from-green-800 hover:to-green-600' : ''
                    )}
                    style={{
                        backgroundColor: isActive ? '#3354F4' : 'transparent',
                        color: isActive ? 'white' : '#A7A7AC',
                        fontSize: isActive ? 22 : 18,
                        height: isActive ? 48 : 30,
                        width: isActive ? 48 : 30
                    }}>
                    {React.cloneElement(icon, { fill: isActive ? '#FFFFFF' : '#A7A7AC' })}
                </span>
                <span
                    className="text-xs font-medium"
                    style={{
                        color: isActive ? '#48bb78' : '#A7A7AC'
                    }}>
                    {title}
                </span>
            </Link>
        </div>
    )
}
