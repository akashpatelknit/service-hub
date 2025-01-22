import React, { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'

const RouteChangeHandler = () => {
    const navigate = useNavigate()

    useEffect(() => {
        const checkToken = () => {
            const token = localStorage.getItem('accessToken')
            console.log(token)

            if (token) {
                try {
                    const decodedToken = jwtDecode(token)
                    console.log('decodedToken', decodedToken)
                    const currentTime = Date.now() / 1000
                    if (decodedToken.exp < currentTime) {
                        localStorage.removeItem('accessToken')
                        navigate('/login')
                    }
                } catch (error) {
                    localStorage.removeItem('accessToken')
                    navigate('/login')
                }
            } else {
                navigate('/login')
            }
        }

        checkToken()
    }, [navigate])

    return null
}

export default RouteChangeHandler
