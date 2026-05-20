import { useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'

const weeklyData = [
    // { time: '10am', sales: 45 },
    // { time: '11am', sales: 20 },
    // { time: '12am', sales: 55 },
    // { time: '01am', sales: 30 },
    // { time: '02am', sales: 28 },
    // { time: '03am', sales: 65 },
    // { time: '04am', sales: 62 },
    // { time: '05am', sales: 45 },
    // { time: '06am', sales: 65 },
    // { time: '07am', sales: 50 },
]

export default function SalesChart() {
    const [filter, setFilter] = useState('Weekly')

    // return (
    //     <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
    //         <CardContent>
    //             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
    //                 <Typography variant="h6" fontWeight="bold">
    //                     Sales Reports
    //                 </Typography>
    //                 <Button
    //                     variant="outlined"
    //                     size="small"
    //                     sx={{ borderRadius: 2, textTransform: 'none' }}
    //                 >
    //                     {filter} ▼
    //                 </Button>
    //             </Box>
    //             <ResponsiveContainer width="100%" height={250}>
    //                 <LineChart data={weeklyData}>
    //                     <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
    //                     <XAxis dataKey="time" tick={{ fontSize: 12 }} />
    //                     <YAxis tick={{ fontSize: 12 }} />
    //                     <Tooltip
    //                         content={({ active, payload, label }) => {
    //                             if (active && payload && payload.length) {
    //                                 return (
    //                                     <Box sx={{
    //                                         backgroundColor: '#1a1a2e',
    //                                         color: 'white',
    //                                         p: 1.5,
    //                                         borderRadius: 2,
    //                                     }}>
    //                                         <Typography variant="caption">Sales</Typography>
    //                                         <Typography variant="body2" fontWeight="bold">
    //                                             {payload[0].value.toLocaleString()}
    //                                         </Typography>
    //                                     </Box>
    //                                 )
    //                             }
    //                             return null
    //                         }}
    //                     />
    //                     <Line
    //                         type="monotone"
    //                         dataKey="sales"
    //                         stroke="#6C8EF5"
    //                         strokeWidth={2}
    //                         dot={{ fill: '#6C8EF5', r: 4 }}
    //                         activeDot={{ r: 6 }}
    //                     />
    //                 </LineChart>
    //             </ResponsiveContainer>
    //         </CardContent>
    //     </Card>
    // )
}