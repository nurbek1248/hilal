import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  FileText, 
  Package, 
  Users, 
  CreditCard, 
  Receipt, 
  Settings, 
  MessageSquare, 
  HelpCircle,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Eye,
  Box,
  Menu,
  X,
  LogOut,
  ChevronRight,
  Building2,
  MapPin
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";

// Mock data - real data would come from Supabase
const mockStats = {
  totalBookings: 1247,
  totalRevenue: 189450,
  activeGuests: 89,
  availableRooms: 23
};

const mockRoomStats = {
  standard: { value: 156, change: 3.2 },
  deluxe: { value: 98, change: 5.1 },
  suite: { value: 42, change: -1.2 },
  total: 296
};

const mockGuestGrowth = [
  { country: "Uzbekistan", value: 847, flag: "🇺🇿" },
  { country: "Russia", value: 417, flag: "🇷🇺" },
  { country: "USA", value: 281, flag: "🇺🇸" },
  { country: "Turkey", value: 228, flag: "🇹🇷" },
  { country: "Kazakhstan", value: 181, flag: "🇰🇿" }
];

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/admin", active: true },
  { title: "Report", icon: FileText, href: "/admin/report" },
  { title: "Products", icon: Package, href: "/admin/products" },
  { title: "Consumer", icon: Users, href: "/admin/consumer" },
];

const financialItems = [
  { title: "Transactions", icon: CreditCard, href: "/admin/transactions" },
  { title: "Invoices", icon: Receipt, href: "/admin/invoices" },
];

const toolItems = [
  { title: "Settings", icon: Settings, href: "/admin/settings" },
  { title: "Feedback", icon: MessageSquare, href: "/admin/feedback" },
  { title: "Help", icon: HelpCircle, href: "/admin/help" },
];

const AdminPage = () => {
  const { t } = useLanguage();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const formatCurrency = (num: number) => {
    return "$" + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 260 : 80 }}
        className="bg-white border-r border-gray-200 flex flex-col"
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            {sidebarOpen && (
              <span className="font-bold text-xl text-gray-800">Hilol Admin</span>
            )}
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {/* Main Menu */}
          <div className="px-3 mb-4">
            {sidebarOpen && <p className="text-xs font-semibold text-gray-400 uppercase mb-2 px-2">MENU</p>}
            {menuItems.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-colors ${
                  activeMenu === item.title
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {sidebarOpen && <span className="font-medium">{item.title}</span>}
              </Link>
            ))}
          </div>

          {/* Users - Special Item */}
          <div className="px-3 mb-4">
            {sidebarOpen && <p className="text-xs font-semibold text-gray-400 uppercase mb-2 px-2">USERS</p>}
            <Link
              to="/admin/users"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <Users className="w-5 h-5" />
              {sidebarOpen && <span className="font-medium">Users Panel</span>}
            </Link>
          </div>

          {/* Financial */}
          <div className="px-3 mb-4">
            {sidebarOpen && <p className="text-xs font-semibold text-gray-400 uppercase mb-2 px-2">FINANCIAL</p>}
            {financialItems.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <item.icon className="w-5 h-5" />
                {sidebarOpen && <span className="font-medium">{item.title}</span>}
              </Link>
            ))}
          </div>

          {/* Tools */}
          <div className="px-3">
            {sidebarOpen && <p className="text-xs font-semibold text-gray-400 uppercase mb-2 px-2">TOOLS</p>}
            {toolItems.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <item.icon className="w-5 h-5" />
                {sidebarOpen && <span className="font-medium">{item.title}</span>}
              </Link>
            ))}
          </div>
        </nav>

        {/* Toggle Button */}
        <div className="p-3 border-t border-gray-200">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div>
            <h1 className="text-xl font-bold text-gray-800">Sales Report</h1>
            <p className="text-sm text-gray-500">
              {new Date().toLocaleDateString("en-US", { 
                weekday: "long", 
                year: "numeric", 
                month: "long", 
                day: "numeric" 
              })}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white font-semibold">
                {user?.email?.charAt(0).toUpperCase() || "A"}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{user?.email?.split("@")[0] || "Admin"}</p>
                <p className="text-sm text-gray-500">Admin</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title="Log out"
            >
              <LogOut className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {/* Total Bookings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6" />
                </div>
                <span className="bg-white/20 px-2 py-1 rounded-full text-sm flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> +8.5%
                </span>
              </div>
              <p className="text-3xl font-bold mb-1">{formatNumber(mockStats.totalBookings)}</p>
              <p className="text-white/80 text-sm">Jami Bronlar</p>
            </motion.div>

            {/* Total Revenue */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-sm flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> +12.4%
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">{formatCurrency(mockStats.totalRevenue)}</p>
              <p className="text-gray-500 text-sm">Jami Daromad</p>
            </motion.div>

            {/* Active Guests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-sm flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> +5.2%
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">{formatNumber(mockStats.activeGuests)}</p>
              <p className="text-gray-500 text-sm">Mehmonlar</p>
            </motion.div>

            {/* Available Rooms */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6 border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <Box className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-sm flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> +3
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">{formatNumber(mockStats.availableRooms)}</p>
              <p className="text-gray-500 text-sm">Bo'sh Xonalar</p>
            </motion.div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Product Statistic */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-6 border border-gray-200"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-1">Xona Statistikasi</h3>
              <p className="text-sm text-gray-500 mb-6">Xonalarni band qilish</p>
              
              <div className="flex items-center justify-center">
                {/* Donut Chart Visual */}
                <div className="relative w-48 h-48">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#E5E7EB" strokeWidth="20" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#EF4444" strokeWidth="20" 
                      strokeDasharray={`${(mockRoomStats.standard.value / mockRoomStats.total) * 251} 251`}
                      strokeDashoffset="0" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#3B82F6" strokeWidth="20" 
                      strokeDasharray={`${(mockRoomStats.deluxe.value / mockRoomStats.total) * 251} 251`}
                      strokeDashoffset={`-${(mockRoomStats.standard.value / mockRoomStats.total) * 251}`} />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#9CA3AF" strokeWidth="20" 
                      strokeDasharray={`${(mockRoomStats.suite.value / mockRoomStats.total) * 251} 251`}
                      strokeDashoffset={`-${((mockRoomStats.standard.value + mockRoomStats.deluxe.value) / mockRoomStats.total) * 251}`} />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-800">{formatNumber(mockRoomStats.total)}</p>
                      <p className="text-xs text-gray-500">Jami</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="text-gray-600">Standart</span>
                  </div>
                  <span className="font-semibold text-gray-800">{formatNumber(mockRoomStats.standard.value)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-gray-600">Deluxe</span>
                  </div>
                  <span className="font-semibold text-gray-800">{formatNumber(mockRoomStats.deluxe.value)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gray-400" />
                    <span className="text-gray-600">Suite</span>
                  </div>
                  <span className="font-semibold text-gray-800">{formatNumber(mockRoomStats.suite.value)}</span>
                </div>
              </div>
            </motion.div>

            {/* Guest Growth */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl p-6 border border-gray-200"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-1">Mehmonlar O'sishi</h3>
              <p className="text-sm text-gray-500 mb-6">Mehmonlar by mamlakat</p>
              
              <div className="space-y-4">
                {mockGuestGrowth.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{item.flag}</span>
                      <span className="font-medium text-gray-800">{item.country}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-800">{formatNumber(item.value)}</span>
                      <MapPin className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>

              {/* growth visualization */}
              <div className="mt-6">
                <div className="flex items-end gap-2 h-24">
                  {mockGuestGrowth.map((item, index) => (
                    <div
                      key={index}
                      className="flex-1 bg-gradient-to-t from-blue-600 to-indigo-600 rounded-t-lg"
                      style={{ 
                        height: `${(item.value / Math.max(...mockGuestGrowth.map(i => i.value))) * 100}%`,
                        minHeight: "20%"
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Booking Habits & Rooms */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Booking Habits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-200"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">Bron Statistikasi</h3>
                  <p className="text-sm text-gray-500">Bu oy</p>
                </div>
              </div>
              
              {/* Simple bar chart */}
              <div className="space-y-4">
                {[
                  { month: "Jan", bookings: 120, revenue: 45000 },
                  { month: "Feb", bookings: 145, revenue: 52000 },
                  { month: "Mar", bookings: 132, revenue: 48000 },
                  { month: "Apr", bookings: 178, revenue: 65000 },
                  { month: "May", bookings: 156, revenue: 58000 },
                  { month: "Jun", bookings: 189, revenue: 72000 },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <span className="w-10 text-sm text-gray-500">{item.month}</span>
                    <div className="flex-1 h-8 flex items-center gap-1">
                      <div 
                        className="h-full bg-blue-600 rounded-lg"
                        style={{ width: `${(item.bookings / 200) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">{formatCurrency(item.revenue)}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-600" />
                  <span className="text-sm text-gray-600">Bronlar soni</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white"
            >
              <h3 className="text-xl font-bold mb-2">Tezkor Amallar</h3>
              <p className="text-white/80 mb-6">Kunlik boshqaruv</p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-white/80" />
                  <span className="text-white/90">Yangi bron qilish</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-white/80" />
                  <span className="text-white/90">Xonalarni ko'rish</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-white/80" />
                  <span className="text-white/90">Mehmonlar ro'yxati</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-white/80" />
                  <span className="text-white/90">Hisobotlar</span>
                </li>
              </ul>
              
              <Link
                to="/"
                className="w-full block text-center bg-white text-blue-600 font-semibold py-3 rounded-xl hover:bg-white/90 transition-colors"
              >
                Saytga Qaytish
              </Link>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminPage;