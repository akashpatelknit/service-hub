import { Checkbox, Input } from 'antd'
import { Button } from '../../components/ui/button'
import { logo } from '../../assets'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import setAuthToken from '../../helper/setAuthToken'
import useStore from '../../store/store'

const Signup = () => {
    const navigate = useNavigate()
    const { setLoading, fetchAdmin } = useStore()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token) {
            navigate('/')
        }
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        axios
            .post(
                '/admin-auth/login',
                {
                    email: email,
                    password: password
                },
                {
                    withCredentials: true
                }
            )
            .then(({ data }) => {
                if (data.statusCode === 200) {
                    fetchAdmin()
                    localStorage.removeItem('token')
                    localStorage.setItem('token', data.data.accessToken)
                    setAuthToken(data.data.accessToken)
                    navigate('/')
                }
            })
            .catch((err) => {
                console.error(err)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <div className="min-h-screen w-full flex items-center justify-center">
            <div className="flex w-screen flex-wrap text-slate-800">
                <div className="relative hidden h-screen select-none flex-col justify-center bg-blue-600 text-center md:flex md:w-1/2">
                    <div className="mx-auto py-16 px-8 text-white xl:w-[40rem]">
                        <span className="rounded-full bg-white px-3 py-1 font-medium text-blue-600">New Feature</span>
                        <p className="my-6 text-3xl font-semibold leading-10">
                            Create animations with{' '}
                            <span className="mx-auto block w-56 whitespace-nowrap rounded-lg bg-orange-400 py-2 text-white">drag and drop</span>
                        </p>
                        <p className="mb-4">
                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt necessitatibus nostrum repellendus ab totam.
                        </p>
                        <a
                            href="#"
                            className="font-semibold tracking-wide text-white underline underline-offset-4">
                            Learn More
                        </a>
                    </div>
                </div>
                <div className="flex w-full flex-col md:w-1/2">
                    <div className="flex justify-center pt-12 md:justify-start md:pl-12">
                        <img
                            src={logo}
                            alt=""
                            className="h-10"
                        />
                    </div>
                    <div className="my-auto mx-auto flex flex-col gap-3 items-center justify-center px-6 pt-8 md:justify-start lg:w-[28rem]">
                        <p className="text-center text-3xl font-bold md:text-left md:leading-tight">Welcome back</p>

                        <div className="flex flex-col gap-5 items-stretch pt-3 md:pt-8 w-full">
                            <Input
                                size="large"
                                placeholder="username or email"
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <Input
                                size="large"
                                placeholder="password"
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <Button
                                variant="primary"
                                className="w-full h-14 py-5"
                                onClick={handleSubmit}>
                                Login
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signup
