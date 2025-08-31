import { Head } from '@inertiajs/react'
import AdminLayout from '~/layouts/AdminLayout'

export default function Chat() {
  return (
    <>
      <Head title="Chat" />
    </>
  )
}

Chat.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>
