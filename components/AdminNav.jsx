
import Link from 'next/link';
import { LayoutDashboard, Package, ShoppingBag, Users, Settings, LogOut } from 'lucide-react';

export default function AdminNav() {
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, href: '/admin' },
    { name: 'Products', icon: <Package size={20} />, href: '/admin/products' },
    { name: 'Orders', icon: <ShoppingBag size={20} />, href: '/admin/orders' },
    { name: 'Customers', icon: <Users size={20} />, href: '/admin/users' },
  ];

  return (
    <aside className="w-64 bg-gray-900 min-h-screen text-white flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-gray-800">
        <h2 className="text-xl font-bold text-orange-500">Admin Center</h2>
        <p className="text-xs text-gray-400 mt-1">Delivery Management</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-500 hover:text-white transition-colors text-gray-300 group"
          >
            <span className="text-gray-400 group-hover:text-white">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button className="flex items-center gap-3 p-3 w-full text-gray-400 hover:text-red-400 transition">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}