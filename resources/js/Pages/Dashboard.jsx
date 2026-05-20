import { usePage } from '@inertiajs/react'
import Dashboard from '../dashboard/Dashboard'

export default function DashboardPage() {
    const props = usePage().props
    return <Dashboard {...props} />
}