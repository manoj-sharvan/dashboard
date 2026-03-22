import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Settings, LogOut, Briefcase } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../features/auth/slices/authSlice';

export const Sidebar: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <aside className="h-full w-64 bg-surface-900 text-white flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-surface-800">
        <Briefcase className="w-6 h-6 text-brand-500 mr-3" />
        <span className="text-xl font-bold tracking-tight">SaaS Admin</span>
      </div>

      <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isActive 
                ? 'bg-surface-800 text-white' 
                : 'text-surface-300 hover:bg-surface-800/50 hover:text-white'
            }`
          }
        >
          <LayoutDashboard className="w-5 h-5 mr-3" />
          Dashboard
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            `flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isActive 
                ? 'bg-surface-800 text-white' 
                : 'text-surface-300 hover:bg-surface-800/50 hover:text-white'
            }`
          }
        >
          <Users className="w-5 h-5 mr-3" />
          Users
        </NavLink>

        {user?.role === 'Admin' && (
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-surface-800 text-white' 
                  : 'text-surface-300 hover:bg-surface-800/50 hover:text-white'
              }`
            }
          >
            <Settings className="w-5 h-5 mr-3" />
            Settings
          </NavLink>
        )}
      </div>

      <div className="p-4 border-t border-surface-800">
        <div className="flex items-center px-3 py-3 rounded-lg bg-surface-800/50 mb-4">
          <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-sm font-bold">
            {user?.name.charAt(0)}
          </div>
          <div className="ml-3 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-surface-400 truncate">{user?.email}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center px-3 py-2.5 text-sm font-medium text-surface-300 hover:text-white hover:bg-surface-800/50 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>
    </aside>
  );
};
