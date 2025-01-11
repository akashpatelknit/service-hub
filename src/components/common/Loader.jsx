import { Spin } from 'antd'
import { LoadingOutlined } from '@ant-design/icons'

const Loader = () => {
    return (
        <div className="w-full h-screen flex items-center justify-center bg-white">
            <Spin
                indicator={
                    <LoadingOutlined
                        style={{ fontSize: 48 }}
                        spin
                    />
                }
            />
        </div>
    )
}

export default Loader
