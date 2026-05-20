import { useState, useEffect, useRef } from 'react'
import { router } from '@inertiajs/react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Alert from '@mui/material/Alert'
import MenuItem from '@mui/material/MenuItem'

function PolkadotCanvas() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')

        function resize() {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resize()
        window.addEventListener('resize', resize)

        const colors = [
            '#ff9307', '#ff6b6b', '#4ecdc4', '#45b7d1',
            '#96ceb4', '#ffeaa7', '#dda0dd', '#98d8c8',
            '#f7dc6f', '#bb8fce'
        ]

        const dots = Array.from({ length: 60 }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: 6 + Math.random() * 22,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: (Math.random() - 0.5) * 1.5,
            vy: (Math.random() - 0.5) * 1.5,
            opacity: 0.3 + Math.random() * 0.4,
        }))

        let animId
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            dots.forEach(d => {
                d.x += d.vx
                d.y += d.vy
                if (d.x < -d.r) d.x = canvas.width + d.r
                if (d.x > canvas.width + d.r) d.x = -d.r
                if (d.y < -d.r) d.y = canvas.height + d.r
                if (d.y > canvas.height + d.r) d.y = -d.r
                ctx.beginPath()
                ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
                ctx.fillStyle = d.color
                ctx.globalAlpha = d.opacity
                ctx.fill()
            })
            ctx.globalAlpha = 1
            animId = requestAnimationFrame(animate)
        }
        animate()

        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
            }}
        />
    )
}

export default function Register({ errors }) {
    const [data, setData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: '',
    })

    function handleSubmit(e) {
        e.preventDefault()
        router.post('/register', data)
    }

    return (
        <Box sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f5f5f5',
            position: 'relative',
        }}>
            <PolkadotCanvas />

            <Card sx={{
                p: 4,
                width: 400,
                position: 'relative',
                zIndex: 1,
                backgroundColor: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(0,0,0,0.08)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            }}>
                <Typography variant="h5" fontWeight="bold" mb={3} textAlign="center">
                    Register KPPILA
                </Typography>

                {errors?.email && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {errors.email}
                    </Alert>
                )}

                {errors?.role && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {errors.role}
                    </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                        label="Nama"
                        fullWidth
                        margin="normal"
                        value={data.name}
                        onChange={e => setData({...data, name: e.target.value})}
                    />
                    <TextField
                        label="Email"
                        type="email"
                        fullWidth
                        margin="normal"
                        value={data.email}
                        onChange={e => setData({...data, email: e.target.value})}
                    />
                    <TextField
                        label="Password"
                        type="password"
                        fullWidth
                        margin="normal"
                        value={data.password}
                        onChange={e => setData({...data, password: e.target.value})}
                    />
                    <TextField
                        label="Konfirmasi Password"
                        type="password"
                        fullWidth
                        margin="normal"
                        value={data.password_confirmation}
                        onChange={e => setData({...data, password_confirmation: e.target.value})}
                    />
                    <TextField
                        select
                        label="Role"
                        fullWidth
                        margin="normal"
                        value={data.role}
                        onChange={e => setData({...data, role: e.target.value})}
                    >
                        <MenuItem value="admin">Admin</MenuItem>
                        <MenuItem value="user">User</MenuItem>
                    </TextField>

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        sx={{
                            mt: 2,
                            backgroundColor: '#ff9307',
                            color: '#000',
                            '&:hover': { backgroundColor: '#e07800' }
                        }}
                    >
                        Register
                    </Button>
                    <Button
                        href="/login"
                        fullWidth
                        sx={{ mt: 1 }}
                    >
                        Sudah punya akun? Login
                    </Button>
                </Box>
            </Card>
        </Box>
    )
}