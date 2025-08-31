import { Head } from '@inertiajs/react'
import AdminLayout from '~/layouts/AdminLayout'

export default function Order() {
  return (
    <>
      <Head title="Order" />
    </>
  )
}

Order.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>
