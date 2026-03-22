import React from 'react';
import { Menu, Search } from 'lucide-react';
import { Input } from '../../shared/components/ui/Input';
import { NotificationDropdown } from '../../features/notifications/components/NotificationDropdown';

interface HeaderProps {
  onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="h-16 bg-white border-b border-surface-200 flex items-center justify-between px-4 lg:px-8 z-10 sticky top-0">
      <div className="flex items-center">
        <button
          onClick={onMenuClick}
          className="mr-4 lg:hidden text-surface-500 hover:text-surface-900 focus:outline-none"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="hidden md:flex items-center w-64 lg:w-96">
          <Input 
            type="text" 
            placeholder="Search anywhere..." 
            icon={<Search className="w-4 h-4" />}
            className="bg-surface-50 border-transparent focus:bg-white"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2 sm:space-x-4">
        <NotificationDropdown />
      </div>
    </header>
  );
};
