import { useForm } from '@inertiajs/react'

export default function Register() {
  const { data, setData, post, processing, errors } = useForm({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
  })

  function submit(e: React.FormEvent) {
    e.preventDefault()
    post('/register')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">Register</h1>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Full Name</label>
            <input
              type="text"
              value={data.fullName}
              onChange={(e) => setData('fullName', e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm mt-1 p-2 border focus:ring focus:ring-indigo-200"
            />
            {errors.fullName && <div className="text-red-500 text-sm">{errors.fullName}</div>}
          </div>
          <div>
            <label className="block text-sm font-medium">Nomor HP</label>
            <input
              type="number"
              value={data.phoneNumber}
              onChange={(e) => setData('phoneNumber', e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm mt-1 p-2 border focus:ring focus:ring-indigo-200"
            />
            {errors.phoneNumber && <div className="text-red-500 text-sm">{errors.phoneNumber}</div>}
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              value={data.email}
              onChange={(e) => setData('email', e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm mt-1 p-2 border focus:ring focus:ring-indigo-200"
            />
            {errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              value={data.password}
              onChange={(e) => setData('password', e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm mt-1 p-2 border focus:ring focus:ring-indigo-200"
            />
            {errors.password && <div className="text-red-500 text-sm">{errors.password}</div>}
          </div>
          <button
            type="submit"
            disabled={processing}
            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
          >
            {processing ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  )
}
