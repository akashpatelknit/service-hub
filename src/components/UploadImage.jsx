import React, { useRef, useState } from 'react'
import { Button, Card, Flex, Image, message, Upload } from 'antd'
import { CloudUploadOutlined, DeleteOutlined, LoadingOutlined } from '@ant-design/icons'
import { IKContext, IKUpload } from 'imagekitio-react'

const publicKey = 'public_jhDAL56uT7gIYPzKxlp0hjm6ySw='
const urlEndpoint = 'https://ik.imagekit.io/tdqyyqklv'

const authenticator = async () => {
    try {
        const response = await fetch('http://localhost:8000/api/v1/imagekit-auth')

        if (!response.ok) {
            const errorText = await response.text()
            throw new Error(`Request failed with status ${response.status}: ${errorText}`)
        }

        const data = await response.json()
        const { signature, expire, token } = data
        return { signature, expire, token }
    } catch (error) {
        throw new Error(`Authentication request failed: ${error.message}`)
    }
}

const ImageUploader = ({ imageUrl, setImageUrl }) => {
    const [loading, setLoading] = useState(false)
    const ikUploadRefTest = useRef(null)
    const [fileName, setFileName] = useState('')

    const handleFileChange = (event) => {
        const file = event.target.files[0]
        if (file) {
            setFileName(file.name)
        }
    }

    const onSuccess = (res) => {
        console.log('Success', res)
        setImageUrl(res.url)
        setLoading(false)
        message.success('Image uploaded successfully')
    }

    const handleDelete = () => {
        setImageUrl('')
        setFileName('')
    }

    return (
        <Flex
            vertical
            style={{ width: '100%' }}>
            <IKContext
                publicKey={publicKey}
                urlEndpoint={urlEndpoint}
                authenticator={authenticator}>
                <IKUpload
                    fileName={fileName}
                    useUniqueFileName={true}
                    isPrivateFile={false}
                    folder="/images"
                    tags={['sample']}
                    ref={ikUploadRefTest}
                    size={1024 * 1024 * 10}
                    style={{ display: 'none' }}
                    onSuccess={onSuccess}
                    multiple={false} // Make sure multiple is set to false if you don't want multiple uploads
                    onChange={handleFileChange}
                    onUploadStart={() => setLoading(true)}
                    onError={(error) => {
                        console.error('Error', error)
                        setLoading(false)
                        message.error('Error uploading image')
                    }}
                />
                <Button
                    icon={<CloudUploadOutlined />}
                    onClick={() => ikUploadRefTest.current.click()}
                    loading={loading}
                    disabled={loading}
                    className="w-fit">
                    Upload
                </Button>
            </IKContext>

            {imageUrl?.length > 0 && (
                <Card
                    bodyStyle={{ padding: 5 }}
                    className="w-full mt-2">
                    <Flex
                        align="center"
                        gap={10}
                        justify="space-between">
                        <div style={{ width: '100%', maxWidth: '200px', minWidth: 100, height: 70 }}>
                            <Image
                                width={100}
                                height={70}
                                src={imageUrl}
                            />
                        </div>
                        <Button
                            className="border-none mr-4"
                            onClick={handleDelete}
                            icon={<DeleteOutlined className="text-red-500" />}
                        />
                    </Flex>
                </Card>
            )}
        </Flex>
    )
}

export default ImageUploader
