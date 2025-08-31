export default function Navbar() {
  return (
    <div className="flex items-center justify-between bg-black text-white p-3">
      {/* Logo */}
      <div>
        <img src="/" alt="logo" className="h-8" />
      </div>

      {/* Input Search */}
      <div className="flex-1 mx-4">
        <input
          type="text"
          placeholder="Cari produk..."
          className="w-full p-2 rounded-md text-black"
        />
      </div>

      {/* Cart Icon */}
      <div className="text-md lg:text-xl cursor-pointer">
        <i className="fa-solid fa-cart-shopping"></i>
      </div>
    </div>
  )
}
