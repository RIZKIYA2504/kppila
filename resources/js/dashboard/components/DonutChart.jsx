import React, { useState, useEffect } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress'; // Untuk loading spinner
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function DonutChart() {
    // 1. Siapkan state untuk menampung data dari database
    const [chartData, setChartData] = useState([]);
    const [loading, setLoading] = useState(true);

    // Warna tetap kita kunci di sisi frontend berdasarkan nama kategori
    const colorMapping = {
        'Sale': '#6C8EF5',
        'Distribute': '#4CAF50',
        'Return': '#FF6B6B'
    };

    // 2. Ambil data dari API Laravel saat komponen pertama kali dimuat
    useEffect(() => {
        fetch('/api/sales-report') // Endpoint API Laravel kamu
            .then((response) => response.json())
            .then((dataBackend) => {
                // Format data dari backend agar sesuai dengan kebutuhan Recharts
                const formattedData = dataBackend.map((item) => ({
                    name: item.kategori, // Contoh field dari database
                    value: Number(item.total), // Pastikan bertipe angka
                    color: colorMapping[item.kategori] || '#9e9e9e' // Fallback warna abu-abu jika kategori tidak cocok
                }));
                
                setChartData(formattedData);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Gagal mengambil data database:", error);
                setLoading(false);
            });
    }, []);

    // 3. Hitung persentase 'Sale' secara dinamis untuk teks di tengah donat
    const totalSemua = chartData.reduce((sum, item) => sum + item.value, 0);
    const dataSale = chartData.find(item => item.name === 'Sale');
    const persentaseSale = totalSemua > 0 && dataSale 
        ? Math.round((dataSale.value / totalSemua) * 100) 
        : 0;

    // Tampilkan loading spinner jika data sedang diambil
    if (loading) {
        return (
            <Card sx={{ borderRadius: 3, display: 'flex', justifyContent: 'center', p: 5 }}>
                <CircularProgress />
            </Card>
        );
    }

    return (
        <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <CardContent>
                <Typography variant="h6" fontWeight="bold" mb={2}>
                    Sales Reports
                </Typography>
                <Box sx={{ position: 'relative', height: 200 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                dataKey="value"
                                startAngle={90}
                                endAngle={-270}
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={index} fill={entry.color} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <Box sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                    }}>
                        {/* Menampilkan persentase Sale secara dinamis dari database */}
                        <Typography variant="h5" fontWeight="bold" textAlign="center">
                            {persentaseSale}%
                        </Typography>
                    </Box>
                </Box>
                <Stack direction="row" justifyContent="center" spacing={2} mt={1}>
                    {chartData.map((item, index) => (
                        <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: item.color }} />
                            <Typography variant="caption">{item.name}</Typography>
                        </Box>
                    ))}
                </Stack>
            </CardContent>
        </Card>
    );
}