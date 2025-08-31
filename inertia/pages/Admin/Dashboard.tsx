import { Head, usePage } from '@inertiajs/react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
} from 'chart.js'
import { Doughnut, Bar, Line } from 'react-chartjs-2'
import AdminLayout from '~/layouts/AdminLayout'

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement
)

export default function Dashboard() {
  const { stats, activities } = usePage().props as any

  // Doughnut: distribusi role user
  const roleData = {
    labels: stats.usersByRole?.map((r: any) => r.role),
    datasets: [
      {
        data: stats.usersByRole?.map((r: any) => r.count),
        backgroundColor: ['#ff004f', '#00f2ff', '#facc15'],
      },
    ],
  }

  // Bar: total produk per toko
  const productData = {
    labels: stats.productsByStore?.map((p: any) => p.store_name),
    datasets: [
      {
        label: 'Products',
        data: stats.productsByStore?.map((p: any) => p.count),
        backgroundColor: '#00f2ff',
      },
    ],
  }

  // Line: jumlah order harian (7 hari terakhir)
  const orderData = {
    labels: stats.ordersDaily?.map((o: any) => o.date),
    datasets: [
      {
        label: 'Orders',
        data: stats.ordersDaily?.map((o: any) => o.count),
        borderColor: '#ff004f',
        backgroundColor: 'rgba(255,0,79,0.1)',
        fill: true,
      },
    ],
  }

  return (
    <>
      <Head title="Dashboard" />
      <div className="p-4 md:p-6 space-y-6">
        {/* Statistik Kartu */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Users', value: stats.users },
            { label: 'Products', value: stats.products },
            { label: 'Stores', value: stats.stores },
            { label: 'Orders', value: stats.orders },
            { label: 'KYC', value: stats.kyc },
            { label: 'Chats', value: stats.chats },
          ]?.map((s) => (
            <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-4 shadow">
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className="text-2xl font-bold">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Chart Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-4 shadow">
            <h3 className="mb-2 font-semibold">User Role</h3>
            <Doughnut data={roleData} />
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <h3 className="mb-2 font-semibold">Products / Store</h3>
            <Bar data={productData} />
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <h3 className="mb-2 font-semibold">Orders (7 hari)</h3>
            <Line data={orderData} />
          </div>
        </div>

        {/* Aktivitas Terbaru */}
        <div className="bg-white rounded-xl p-4 shadow">
          <h3 className="mb-4 font-semibold">Aktivitas Terbaru</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Notifikasi</th>
                  <th className="text-left p-2">Aksi</th>
                  <th className="text-left p-2">Waktu</th>
                </tr>
              </thead>
              <tbody>
                {activities?.map((act: any) => (
                  <tr key={act.id} className="border-b">
                    <td className="p-2">
                      {act.action == 'created'
                        ? `Membuat ${act.entity} Baru`
                        : `Mengupdate ${act.entity}`}
                    </td>
                    <td className="p-2">{act.action}</td>
                    <td className="p-2">
                      {new Date(act.updated_at).toLocaleString('id-ID', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

Dashboard.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>
