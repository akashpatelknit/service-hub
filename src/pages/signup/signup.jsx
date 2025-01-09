import { Checkbox, Input } from 'antd'
import { Button } from '../../components/ui/button'
import { logo } from '../../assets'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const Signup = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [username, setUsername] = useState('')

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
                        <p className="text-center text-3xl font-bold md:text-left md:leading-tight">Create your free account</p>
                        <form className="flex flex-col gap-5 items-stretch pt-3 md:pt-8">
                            <Input
                                className="h-10"
                                placeholder="username"
                            />
                            <Input
                                className="h-10"
                                placeholder="user@gmail.com"
                            />
                            <Input
                                className="h-10"
                                placeholder="*******"
                            />
                            <div className="block">
                                <Checkbox />
                                <label className="inline-block ml-3">
                                    {' '}
                                    I agree to the{' '}
                                    <a
                                        className="underline"
                                        href="#">
                                        Terms and Conditions
                                    </a>
                                </label>
                            </div>
                            <Button
                                variant="primary"
                                className="w-full h-14 py-5">
                                Sign Up
                            </Button>
                        </form>
                        <p className="mt-6 text-center font-medium md:text-left">
                            Already have an account?
                            <Link
                                to="/login"
                                className="whitespace-nowrap font-semibold text-blue-700 ml-2">
                                Login here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signup
