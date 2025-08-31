import { Head } from '@inertiajs/react'
import AdminLayout from '~/layouts/AdminLayout'

export default function Store() {
  return (
    <>
      <Head title="Store" />
    </>
  )
}

Store.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>
