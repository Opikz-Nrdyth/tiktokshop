import { Head } from '@inertiajs/react'
import AdminLayout from '~/layouts/AdminLayout'

export default function Product() {
  return (
    <>
      <Head title="Product" />
    </>
  )
}

Product.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>
