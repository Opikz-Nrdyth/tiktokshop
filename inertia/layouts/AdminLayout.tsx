import React, { useState } from 'react'
import { Link, usePage, router } from '@inertiajs/react'

interface Props {
  children: React.ReactNode
}

export default function AdminLayout({ children }: Props) {
  const { auth } = usePage().props as any
  const { url } = usePage()
  const [showProfile, setShowProfile] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navItems = [
    { label: 'Dashboard', href: '/admin' },
    { label: 'Users', href: '/admin/users' },
    { label: 'Products', href: '/admin/products' },
    { label: 'Stores', href: '/admin/stores' },
    { label: 'Orders', href: '/admin/orders' },
    { label: 'KYC', href: '/admin/kyc' },
    { label: 'Chats', href: '/admin/chats' },
  ]

  const isActive = (href: string) => url == href

  const logout = () => {
    router.post('/logout')
  }

  return (
    <>
      <div className="min-h-screen flex flex-col bg-white text-black">
        {/* Header */}
        <header className="flex items-center h-[70px] justify-between px-10 py-3 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <span className="text-xl font-bold tracking-widest">TikTok Admin</span>
          </div>

          {/* User & Logout */}
          <div className="relative flex items-center">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center space-x-2"
            >
              <span className="hidden md:inline">{auth.user?.fullName}</span>
              <img
                src={`https://ui-avatars.com/api/?name=${auth.user?.fullName}&background=000&color=fff`}
                alt="avatar"
                className="w-8 h-8 rounded-lg"
              />
            </button>
            {showProfile && (
              <div className="absolute right-0 mt-[170px] w-48 bg-white border rounded shadow-lg z-20">
                <div className="p-3 text-sm">
                  <p className="font-semibold">{auth.user?.fullName}</p>
                  <p className="text-gray-500">{auth.user?.email}</p>
                </div>
                <button
                  onClick={logout}
                  className="w-full text-left px-3 py-2 text-red-600 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
            {/* Hamburger (Mobile) */}
            <button className="lg:hidden p-2" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {sidebarOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </header>

        <div className="flex flex-1">
          {/* Sidebar */}
          <aside
            className={`${
              sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-10 w-64 bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 md:flex`}
          >
            <nav className="flex-1 p-4 space-y-2">
              {navItems?.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    isActive(item.href)
                      ? 'block px-4 py-2 rounded transition-all bg-black border-2 border-b-teal-500 border-l-teal-500 border-t-pink-700 border-r-pink-700 text-white'
                      : 'block px-4 py-2 rounded transition-all border-2 border-transparent hover:bg-black hover:border-2 hover:border-b-teal-500 hover:border-l-teal-500 hover:border-t-pink-700 hover:border-r-pink-700 hover:text-white'
                  }
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>

          {/* Overlay (mobile) */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 bg-black/30 z-5 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Main Content */}
          <main className="flex-1 p-1 md:p-6 w-full">{children}</main>
        </div>
      </div>
    </>
  )
}
