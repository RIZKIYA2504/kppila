import { useState, useEffect } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix icon leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function ChangeView({ center }) {
    const map = useMap()
    map.setView(center, 15)
    return null
}

export default function MapComponent() {
    const [position, setPosition] = useState([0.5333, 101.4500])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setPosition([pos.coords.latitude, pos.coords.longitude])
                    setLoading(false)
                },
                (err) => {
                    setError('Tidak bisa mendapatkan lokasi!')
                    setLoading(false)
                }
            )
        } else {
            setError('Browser tidak mendukung GPS!')
            setLoading(false)
        }
    }, [])

    return (
        <Card variant="outlined" sx={{ width: '100%' }}>
            <CardContent>
                <Typography component="h2" variant="subtitle2" sx={{ mb: 2 }}>
                    Lokasi Saya
                </Typography>

                {error && (
                    <Typography color="error" sx={{ mb: 2 }}>
                        {error}
                    </Typography>
                )}

                {loading ? (
                    <Box sx={{ height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography>Mencari lokasi...</Typography>
                    </Box>
                ) : (
                    <MapContainer
                        center={position}
                        zoom={15}
                        style={{ height: '400px', width: '100%', borderRadius: '8px' }}
                    >
                        <ChangeView center={position} />
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={position}>
                            <Popup>
                                Lokasi kamu sekarang! 📍
                            </Popup>
                        </Marker>
                    </MapContainer>
                )}
            </CardContent>
        </Card>
    )
}