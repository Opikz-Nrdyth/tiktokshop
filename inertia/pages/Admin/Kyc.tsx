import React, { useEffect, useState } from 'react'
import { Head, usePage, router } from '@inertiajs/react'
import DetailPopup from '~/components/DetailPopup'
import AdminLayout from '~/layouts/AdminLayout'
import PopupForm from '~/components/PopupForm'
import { toast } from 'react-toastify'

export default function Kyc() {
  const { kycs, session } = usePage().props as any
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [detailKyc, setDetailKyc] = useState<any>(null)
  const [editKyc, setEditKyc] = useState<any>(null)
  const [file, setFile] = useState<File | null>(null)

  /* ---------- Form ---------- */
  const [form, setForm] = useState({
    document_type: 'ktp',
    document_number: '',
    document_file: '',
    status: 'pending',
    user_id: kycs?.user_id,
    reviewed_by: null,
  })

  const resetForm = () => {
    setForm({
      document_type: 'ktp',
      document_number: '',
      document_file: '',
      status: 'pending',
      user_id: kycs?.user_id,
      reviewed_by: null,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData()
    Object.entries(form).forEach(([k, v]) => formData.append(k, v))
    if (file) formData.append('document_file', file)

    router.put(`/admin/kyc/${editKyc?.id}`, formData, {
      forceFormData: true,
      onFinish: () => setFile(null),
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  }

  /* ---------- Filter & Search ---------- */
  const [search, setSearch] = useState('')
  const [statusFilter, setStatus] = useState('')

  const filtered = kycs.filter(
    (k: any) =>
      (k.document_number?.toLowerCase().includes(search?.toLowerCase()) ||
        k.status?.toLowerCase().includes(search?.toLowerCase())) &&
      (statusFilter ? k.status === statusFilter : true)
  )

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

  console.log(filtered)

  return (
    <>
      <Head title="KYC" />
      <div className="p-4 md:p-6 space-y-6">
        {/* Header + Tambah */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h1 className="text-2xl font-bold text-black">KYC</h1>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <input
            type="text"
            placeholder="Cari nomor dokumen / status"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            <option value="">Semua Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {/* Tabel */}
        <div className="bg-white border border-gray-200 rounded-xl shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left">Tipe Dokumen</th>
                <th className="p-3 text-left">Nomor</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((k: any) => (
                <tr key={k.id} className="border-t">
                  <td className="p-3">{k.documentType?.toUpperCase()}</td>
                  <td className="p-3">{k.documentNumber}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold uppercase
                        ${
                          k.status === 'approved'
                            ? 'bg-green-100 text-green-700'
                            : k.status === 'rejected'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-yellow-100 text-yellow-700'
                        }`}
                    >
                      {k.status}
                    </span>
                  </td>
                  <td className="p-3 space-x-2 flex items-center">
                    <button
                      onClick={() => {
                        setDetailKyc(k)
                        setIsOpen(true)
                      }}
                      className="text-blue-500 hover:underline"
                    >
                      Lihat
                    </button>
                    <button
                      onClick={() => {
                        resetForm()
                        setEditKyc(k)
                        setForm({
                          document_type: k.documentType ?? 'ktp',
                          document_number: k.documentNumber,
                          document_file: '',
                          status: k.status,
                          user_id: k.userId,
                          reviewed_by: k.reviewedBy ?? null,
                        })
                        setIsFormOpen(true) // popup form
                      }}
                      className="text-pink-500 hover:underline"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Popup Form */}
      <PopupForm
        isOpen={isFormOpen}
        onClose={() => setIsOpen(false)}
        title="Edit Kyc User"
        onSubmit={handleSubmit}
      >
        <input
          type="number"
          placeholder="Nomor Dokumen"
          value={form.document_number}
          onChange={(e) => setForm({ ...form, document_number: e.target.value })}
          className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
        />

        <select
          value={form.document_type}
          onChange={(e) => setForm({ ...form, document_type: e.target.value })}
          className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="ktp">KTP</option>
          <option value="sim">SIM</option>
          <option value="passport">Passport</option>
        </select>
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>

        {/* Upload File */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-900">Upload Dokumen</label>

          {/* Drop-zone */}
          <div
            className="relative border-2 border-dashed border-pink-400 rounded-xl p-6 text-center hover:border-blue-500 transition cursor-pointer"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                setFile(e.dataTransfer.files[0])
              }
            }}
          >
            <svg
              className="mx-auto h-12 w-12 text-pink-500"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
            >
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" />
            </svg>
            <p className="mt-2 text-sm text-gray-600">Drag & drop atau klik untuk pilih file</p>
            <input
              type="file"
              accept="image/*"
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={(e) => e.target.files && setFile(e.target.files[0])}
            />
          </div>

          {/* Preview & Nama File */}
          {file && (
            <div className="mt-2 flex items-center space-x-3 rounded-lg border border-blue-300 p-3 bg-blue-50">
              <div
                className="w-16 h-16 rounded-md bg-cover bg-center"
                style={{ backgroundImage: `url(${URL.createObjectURL(file)})` }}
              />
              <div>
                <p className="text-sm font-medium text-gray-900">{file.name}</p>
                <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
          )}

          {editKyc?.documentFile && (
            <div className="mt-2 flex items-center space-x-3 rounded-lg border border-blue-300 p-3 bg-blue-50">
              <div
                className="w-16 h-16 rounded-md bg-cover bg-center"
                style={{ backgroundImage: `url(${editKyc?.documentFile})` }}
              />
              {editKyc?.documentFsile}
              <p className="text-sm font-medium text-gray-900">File Lama</p>
            </div>
          )}
        </div>
      </PopupForm>

      {/* Detail Popup */}
      {detailKyc && (
        <DetailPopup
          isOpen={isOpen}
          onClose={() => setDetailKyc(null)}
          title="Detail KYC"
          data={{
            'File': <img src={detailKyc?.documentFile} />,
            'ID': detailKyc?.id,
            'Pemilik': detailKyc?.user?.fullName,
            'Tipe Dokumen': detailKyc?.document_type?.toUpperCase(),
            'Nomor Dokumen': detailKyc?.documentNumber,
            'Status': detailKyc?.status,
            'Reviewer': detailKyc.reviewer?.fullName || '-',
            'Tgl. Dibuat': new Date(detailKyc.createdAt)?.toLocaleDateString('id-ID'),
            'Terakhir Diubah': new Date(detailKyc.updatedAt)?.toLocaleDateString('id-ID'),
          }}
        />
      )}
    </>
  )
}

Kyc.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>
