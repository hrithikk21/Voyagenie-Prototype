import { Outlet } from 'react-router-dom'
import { FiBell, FiSearch } from 'react-icons/fi'
import AdminSidebar from '../../components/admin/AdminSidebar.jsx'

export default function AdminLayout() {
  return (
    <div className="flex bg-cloud-100/60 min-h-screen">
      <AdminSidebar />
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-ocean-100 px-6 sm:px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 bg-cloud-100 rounded-full px-4 py-2 w-full max-w-xs">
            <FiSearch className="text-ink-500" size={15} />
            <input placeholder="Search…" className="bg-transparent text-sm focus:outline-none w-full" />
          </div>
          <div className="flex items-center gap-4">
            <button className="grid place-items-center w-10 h-10 rounded-full bg-cloud-100 text-ocean-700 relative">
              <FiBell size={16} />
              <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-amber-400" />
            </button>
            <img src="https://i.pravatar.cc/100?img=68" alt="Admin" className="w-10 h-10 rounded-full object-cover" />
          </div>
        </header>
        <main className="px-6 sm:px-10 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
