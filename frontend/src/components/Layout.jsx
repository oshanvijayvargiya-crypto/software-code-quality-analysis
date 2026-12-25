import { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Terminal, LayoutDashboard, FileCode2, User, LogOut, Menu, X } from 'lucide-react';

export default function Layout({ children }) {
  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/upload', label: 'New Scan', icon: FileCode2 },
    { to: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#000000] flex flex-col md:flex-row text-[#ffffff]">
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between px-4 h-14 bg-[#000000]/95 backdrop-blur-md border-b border-[#262626] sticky top-0 z-30">
        <Link to="/dashboard" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#1a1a1a] border border-[#262626] flex items-center justify-center p-1">
            <img src="/logo.svg" alt="CodeInsight" className="w-full h-full object-contain" />
          </div>
          <span className="font-bold text-[15px] text-[#ffffff]">CodeInsight</span>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 text-[#a3a3a3] hover:text-[#ffffff] hover:bg-[#1a1a1a] rounded-lg transition-colors"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Slide-over Drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-72 max-w-[85vw] bg-[#000000] border-r border-[#262626] z-50 flex flex-col md:hidden transform transition-transform duration-200 ease-out ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-4 h-14 border-b border-[#262626] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#1a1a1a] border border-[#262626] flex items-center justify-center p-1">
              <img src="/logo.svg" alt="CodeInsight" className="w-full h-full object-contain" />
            </div>
            <span className="font-bold text-[15px] text-[#ffffff]">CodeInsight</span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-1.5 text-[#a3a3a3] hover:text-[#ffffff] rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[0.875rem] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#242424] text-[#ffffff] border border-[#404040]'
                    : 'text-[#a3a3a3] hover:text-[#ffffff] hover:bg-[#1a1a1a]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#262626]">
          <div className="mb-2.5 px-3 py-2 bg-[#1a1a1a] border border-[#262626] rounded-lg text-[0.75rem] text-[#a3a3a3] truncate">
            Signed in as <span className="text-[#ffffff] font-medium">{user?.name || 'Developer'}</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-[#ef4444] hover:bg-[#1a1a1a] border border-[#262626] transition-colors rounded-full text-[0.875rem] font-medium"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:flex w-60 border-r border-[#262626] bg-[#000000] flex-col shrink-0 min-h-screen sticky top-0 h-screen">
        <div className="px-5 h-16 border-b border-[#262626] flex items-center">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#1a1a1a] border border-[#262626] flex items-center justify-center p-1">
              <img src="/logo.svg" alt="CodeInsight" className="w-full h-full object-contain" />
            </div>
            <span className="font-bold text-[15px] text-[#ffffff]">CodeInsight</span>
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3.5 py-2.5 text-[0.875rem] font-medium transition-colors rounded-lg ${
                  isActive
                    ? 'bg-[#242424] text-[#ffffff] border border-[#404040]'
                    : 'text-[#a3a3a3] hover:text-[#ffffff] hover:bg-[#1a1a1a]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#262626]">
          <div className="mb-2.5 px-3 py-2 bg-[#1a1a1a] border border-[#262626] rounded-lg text-[0.75rem] text-[#a3a3a3] truncate">
            <span className="text-[#a3a3a3]">User:</span>{' '}
            <span className="text-[#ffffff] font-medium">{user?.name || 'Developer'}</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[#a3a3a3] hover:text-[#ffffff] hover:bg-[#1a1a1a] transition-colors rounded-lg text-[0.875rem] font-medium"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-y-auto bg-[#000000]">{children}</main>
    </div>
  );
}
