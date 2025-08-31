import React, { useEffect, useState } from 'react'
import { Head, usePage, router } from '@inertiajs/react'
import PopupForm from '~/components/PopupForm'
import AdminLayout from '~/layouts/AdminLayout'
import DetailPopup from '~/components/DetailPopup'
import { toast } from 'react-toastify'

export default function Users() {
  const { users, total, total_thisMonth, growth, session } = usePage().props as any
  const [isOpen, setIsOpen] = useState(false)
  const [editUser, setEditUser] = useState<any>(null)
  const [detailUser, setDetailUser] = useState<any>(null)
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [search, setSearch] = useState('')
  const [roleFilter, setRole] = useState('')

  const [form, setForm] = useState({
    full_name: '',
    phone_number: '',
    kyc_status: 'pending',
    email: '',
    role: 'user',
    user_status: 'pending',
    kyc_document: '',
    password: '',
  })

  const resetForm = () => {
    setForm({
      full_name: '',
      email: '',
      role: 'user',
      user_status: 'pending',
      kyc_status: 'pending',
      kyc_document: '',
      password: '',
      phone_number: '',
    })
    setEditUser(null)
  }

  useEffect(() => {
    const notif = session.notification
    if (notif) {
      if (notif.status == 'error') {
        toast.error(notif.message)
      } else if (notif.status == 'warning') {
        toast.warning(notif.message)
      } else {
        toast.success(notif.message)
      }
    }
  }, [session])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.put(`/admin/users/${editUser.id}`, form, { onFinish: resetForm })
    setIsOpen(false)
  }

  const handleApprove = (u: any) => {
    router.post(`/admin/user/status/${u.id}`, { status: 'approved' })
  }

  const handleReject = (u: any) => {
    router.post(`/admin/user/status/${u.id}`, { status: 'rejected' })
  }

  const filtered = users.filter(
    (u: any) =>
      (u.fullName.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())) &&
      (roleFilter ? u.role === roleFilter : true)
  )

  /* ---------- Growth Direction ---------- */
  const growthColor = growth >= 0 ? 'text-green-500' : 'text-red-500'
  const growthIcon = growth >= 0 ? '↑' : '↓'

  /* ---------- Tabel ---------- */
  return (
    <>
      <Head title="Users" />
      <div className="p-4 md:p-6 space-y-6 w-full">
        {/* Header + Tambah */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h1 className="text-2xl font-bold text-black">Users</h1>
          <button
            onClick={() => {
              resetForm()
              setIsOpen(true)
            }}
            className="px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition"
          >
            Tambah User
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Total Users */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow">
            <p className="text-sm text-gray-500">Total Users</p>
            <p className="text-3xl font-bold text-black">{total}</p>
          </div>

          {/* Total Users Bulan ini */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow">
            <p className="text-sm text-gray-500">Total Users Bulan Ini</p>
            <p className="text-3xl font-bold text-black">{total_thisMonth}</p>
          </div>

          {/* Growth */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow">
            <p className="text-sm text-gray-500">Pertumbuhan Bulan Ini</p>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`text-3xl font-bold ${growthColor}`}>{growthIcon}</span>
              <span className={`text-3xl font-bold ${growthColor}`}>{Math.abs(growth)}%</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <input
            type="text"
            placeholder="Cari nama atau email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <select
            value={roleFilter}
            onChange={(e) => setRole(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            <option value="">Semua Role</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </div>
        {/* Tabel */}
        <div className="bg-white border w-full border-gray-200 rounded-xl shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left">Nama</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Role</th>
                <th className="p-3 text-left">Status User</th>
                <th className="p-3 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u: any) => (
                <tr key={u.id} className="border-t">
                  <td className="p-3">{u.fullName}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold uppercase
                        ${u.role === 'admin' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'}`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold uppercase
                        ${u?.userStatus === 'pending' ? 'bg-yellow-100 text-yellow-700' : u?.userStatus === 'approved' ? 'bg-green-100 text-green-700' : 'bg-pink-100 text-pink-700'}`}
                    >
                      {u?.userStatus}
                    </span>
                  </td>
                  <td className="p-3 space-x-2 flex items-center">
                    {u?.userStatus.toLowerCase() == 'approved' ||
                    u?.userStatus.toLowerCase() == 'rejected' ? (
                      <>
                        <button
                          onClick={() => {
                            setDetailUser(u)
                          }}
                          className="text-blue-500 hover:underline"
                        >
                          Lihat
                        </button>
                        <button
                          onClick={() => {
                            setEditUser(u)
                            setForm({
                              full_name: u.fullName,
                              email: u.email,
                              role: u.role,
                              user_status: u.userStatus,
                              kyc_document: '',
                              kyc_status: '',
                              password: '',
                              phone_number: u.phoneNumber,
                            })
                            setIsOpen(true)
                          }}
                          className="text-pink-500 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Hapus user ini?')) {
                              router.delete(`/admin/users/${u.id}`)
                            }
                          }}
                          className="text-red-500 hover:underline"
                        >
                          Hapus
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            handleApprove(u)
                          }}
                          className="text-green-600 font-extrabold hover:underline cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            handleReject(u)
                          }}
                          className="text-red-600 hover:underline cursor-pointer"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => {
                            setDetailUser(u)
                          }}
                          className="text-blue-500 hover:underline"
                        >
                          Lihat
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Popup Form */}
      <PopupForm
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={editUser ? 'Edit User' : 'Tambah User'}
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Nama Lengkap"
          value={form.full_name}
          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <select
          value={form.user_status}
          onChange={(e) => setForm({ ...form, user_status: e.target.value })}
          className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
        <input
          type="text"
          placeholder="Nomor HP"
          maxLength={13}
          value={form.phone_number}
          onChange={(e) => setForm({ ...form, phone_number: e.target.value })}
          className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="show-password"
            onChange={(e) => {
              if (e.target.checked) {
                setShowPassword(true)
              } else {
                setShowPassword(false)
              }
            }}
          />
          <label htmlFor="show-password">Lihat Password</label>
        </div>
      </PopupForm>
      <DetailPopup
        isOpen={!!detailUser}
        onClose={() => setDetailUser(null)}
        title="Detail User"
        data={{
          'ID': detailUser?.id,
          'Nama': detailUser?.fullName,
          'Email': (
            <a
              className="text-blue-600 underline"
              target="_blank"
              rel="noopener noreferrer"
              href={`mailto:${detailUser?.email}`}
            >
              {detailUser?.email}
            </a>
          ),
          'Role': (
            <span
              className={`px-2 py-1 rounded text-xs font-semibold uppercase
                        ${detailUser?.role === 'admin' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'}`}
            >
              {detailUser?.role}
            </span>
          ),
          'Nomor HP': (
            <a
              href={`https://wa.me/${detailUser?.phoneNumber}`}
              className="text-blue-600 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {detailUser?.phoneNumber}
            </a>
          ),
          'Status': (
            <span
              className={`px-2 py-1 rounded text-xs font-semibold uppercase
                        ${detailUser?.userStatus === 'pending' ? 'bg-yellow-100 text-yellow-700' : detailUser?.userStatus === 'approved' ? 'bg-green-100 text-green-700' : 'bg-pink-100 text-pink-700'}`}
            >
              {detailUser?.userStatus}
            </span>
          ),
          'Status KYC': (
            <span
              className={`px-2 py-1 rounded text-xs font-semibold uppercase
                        ${detailUser?.kycStatus === 'pending' ? 'bg-yellow-100 text-yellow-700' : detailUser?.kycStatus === 'approved' ? 'bg-green-100 text-green-700' : 'bg-pink-100 text-pink-700'}`}
            >
              {detailUser?.kycStatus}
            </span>
          ),
          'Tgl. Dibuat': new Date(detailUser?.createdAt).toLocaleDateString('id-ID'),
          'Terakhir Diubah': new Date(detailUser?.updatedAt).toLocaleDateString('id-ID'),
        }}
      />
    </>
  )
}

Users.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>
