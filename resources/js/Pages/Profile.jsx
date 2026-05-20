import { useState } from 'react'
import { usePage, router } from '@inertiajs/react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import Divider from '@mui/material/Divider'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'

export default function Profile() {
    const { auth, errors } = usePage().props
    const [profileData, setProfileData] = useState({
        name: auth?.user?.name || '',
        email: auth?.user?.email || '',
    })
    const [passwordData, setPasswordData] = useState({
        current_password: '',
        password: '',
        password_confirmation: '',
    })
    const [profileSuccess, setProfileSuccess] = useState(false)
    const [passwordSuccess, setPasswordSuccess] = useState(false)

    function handleProfileSubmit(e) {
        e.preventDefault()
        router.post('/profile/update', profileData, {
            onSuccess: () => setProfileSuccess(true)
        })
    }

    function handlePasswordSubmit(e) {
        e.preventDefault()
        router.post('/profile/password', passwordData, {
            onSuccess: () => {
                setPasswordSuccess(true)
                setPasswordData({
                    current_password: '',
                    password: '',
                    password_confirmation: '',
                })
            }
        })
    }

    
   return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 2 }}>
        
        {/* Tombol Back di kiri */}
        <Button
            variant="outlined"
            size="small"
            onClick={() => router.visit('/')}
            sx={{
                minWidth: 0,
                width: 36,
                height: 36,
                borderRadius: '50%',
                p: 0,
                mt: 3
            }}
        >
            ←
        </Button>

            <Card>
                <CardContent>
                    {/* Avatar */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Avatar sx={{ width: 56, height: 56, fontSize: 24, backgroundColor: '#1976d2' }}>
                            {auth?.user?.name?.charAt(0).toUpperCase()}
                        </Avatar>
                        <Box>
                            <Typography variant="h6" fontWeight="bold">
                                {auth?.user?.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {auth?.user?.email}
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    {/* Info */}
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" color="text.secondary">Bergabung sejak</Typography>
                        <Typography variant="body2" fontWeight="medium">
                            {new Date(auth?.user?.created_at).toLocaleDateString('id-ID')}
                        </Typography>
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    {/* Ganti Nama & Email */}
                    <Typography variant="h6" fontWeight="bold" mb={1}>
                        Ubah Profil
                    </Typography>

                    {profileSuccess && (
                        <Alert severity="success" sx={{ mb: 2 }}>
                            Profil berhasil diubah!
                        </Alert>
                    )}

                    {errors?.email && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {errors.email}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleProfileSubmit}>
                        <TextField
                            label="Nama"
                            fullWidth
                            size="small"
                            margin="dense"
                            value={profileData.name}
                            onChange={e => setProfileData({...profileData, name: e.target.value})}
                        />
                        <TextField
                            label="Email"
                            type="email"
                            fullWidth
                            size="small"
                            margin="dense"
                            value={profileData.email}
                            onChange={e => setProfileData({...profileData, email: e.target.value})}
                        />
                        <Button
                            type="submit"
                            variant="contained"
                            size="small"
                            sx={{ mt: 2, backgroundColor: '#ff9307', color: '#000', '&:hover': { backgroundColor: '#FFB300' } }}
                        >
                            Simpan Profil
                        </Button>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    {/* Ganti Password */}
                    <Typography variant="h6" fontWeight="bold" mb={1}>
                        Ganti Password
                    </Typography>

                    {passwordSuccess && (
                        <Alert severity="success" sx={{ mb: 2 }}>
                            Password berhasil diubah!
                        </Alert>
                    )}

                    {errors?.current_password && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {errors.current_password}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handlePasswordSubmit}>
                        <TextField
                            label="Password Lama"
                            type="password"
                            fullWidth
                            size="small"
                            margin="dense"
                            value={passwordData.current_password}
                            onChange={e => setPasswordData({...passwordData, current_password: e.target.value})}
                        />
                        <TextField
                            label="Password Baru"
                            type="password"
                            fullWidth
                            size="small"
                            margin="dense"
                            value={passwordData.password}
                            onChange={e => setPasswordData({...passwordData, password: e.target.value})}
                        />
                        <TextField
                            label="Konfirmasi Password Baru"
                            type="password"
                            fullWidth
                            size="small"
                            margin="dense"
                            value={passwordData.password_confirmation}
                            onChange={e => setPasswordData({...passwordData, password_confirmation: e.target.value})}
                        />
                        <Button
                            type="submit"
                            variant="contained"
                            size="small"
                            sx={{ mt: 2, backgroundColor: '#FFC107', color: '#000', '&:hover': { backgroundColor: '#FFB300' } }}
                        >
                            Simpan Password
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    )
}