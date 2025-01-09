import React, { useCallback, useEffect, useState } from 'react'
import { Button, Modal } from 'antd'
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api'
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps'

const GMap = () => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const containerStyle = {
        width: '100%',
        height: '400px'
    }

    const [center, setCenter] = useState(null)
    const [markerPosition, setMarkerPosition] = useState(null)

    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
    })

    const [map, setMap] = useState(null)

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const location = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    }
                    setCenter(location)
                    setMarkerPosition(location)
                },
                (error) => {
                    console.error('Error getting current position:', error)
                    const fallbackLocation = {
                        lat: 37.7749, // Example fallback latitude
                        lng: -122.4194 // Example fallback longitude
                    }
                    setCenter(fallbackLocation)
                    setMarkerPosition(fallbackLocation)
                },
                {
                    enableHighAccuracy: true, // Ensures the most accurate location
                    timeout: 10000, // Timeout for the request
                    maximumAge: 0 // Do not cache location
                }
            )
        }
    }, [])

    const onLoad = useCallback((map) => {
        setMap(map)
    }, [])

    const onUnmount = useCallback(() => {
        setMap(null)
    }, [])

    const showModal = () => {
        setIsModalOpen(true)
    }

    const handleOk = () => {
        setIsModalOpen(false)
    }

    const handleCancel = () => {
        setIsModalOpen(false)
    }

    const handleLocate = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const location = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    }
                    setCenter(location)
                    setMarkerPosition(location)
                    if (map) {
                        map.panTo(location) // Pans the map to the new location
                    }
                },
                (error) => {
                    console.error('Error getting current position:', error)
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            )
        }
    }

    return (
        <>
            <Button
                type="primary"
                onClick={showModal}>
                Open Modal
            </Button>
            <Modal
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
                footer={null}
                width={900}
                centered>
                <Button
                    onClick={handleLocate}
                    type="primary"
                    style={{ marginBottom: '10px' }}>
                    Point to Current Location
                </Button>
                {/* {isLoaded && center ? (
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={15} // Adjust zoom level for clarity
            onLoad={onLoad}
            onUnmount={onUnmount}
            options={{
              zoomControl: true,
              streetViewControl: false,
              mapTypeControl: false,
            }}
          >
            {markerPosition && <Marker position={markerPosition} />}
          </GoogleMap>
        ) : (
          <div>Loading...</div>
        )} */}
                <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
                    <Map
                        style={{ width: '100%', height: '400px' }}
                        defaultCenter={center}
                        defaultZoom={30}
                        gestureHandling={'greedy'}
                        disableDefaultUI={true}
                        mapId={'7a7269f888f3dc7a'}>
                        <AdvancedMarker
                            position={center}
                            draggable={true}
                        />
                    </Map>
                </APIProvider>
            </Modal>
        </>
    )
}

export default GMap
