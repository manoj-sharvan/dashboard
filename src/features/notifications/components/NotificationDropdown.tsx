import React, { useState, useRef, useEffect } from 'react';
import { Bell, Clock, Info, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { markAsRead, markAllAsRead, clearAll } from '../slices/notificationsSlice';
import { formatDistanceToNow } from '../../../shared/utils/dateUtils';
import { Card } from '../../../shared/components/ui/Card';

const iconMap = {
  info: <Info className="w-4 h-4 text-blue-500" />,
  success: <CheckCircle className="w-4 h-4 text-green-500" />,
  warning: <AlertTriangle className="w-4 h-4 text-amber-500" />,
  error: <XCircle className="w-4 h-4 text-red-500" />,
};

export const NotificationDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dispatch = useAppDispatch();
  const { notifications, unreadCount } = useAppSelector((state) => state.notifications);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-surface-500 hover:text-surface-900 hover:bg-surface-100 rounded-full transition-colors focus:outline-none"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border border-white">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <Card className="absolute right-0 mt-2 w-80 sm:w-96 max-h-[500px] overflow-hidden flex flex-col z-50 shadow-xl animate-in fade-in zoom-in duration-200">
          <div className="p-4 border-b border-surface-100 flex items-center justify-between bg-surface-50/50">
            <h3 className="font-semibold text-surface-900">Notifications</h3>
            <div className="flex gap-2">
              <button
                onClick={() => dispatch(markAllAsRead())}
                className="text-xs text-brand-600 hover:underline font-medium"
              >
                Mark all read
              </button>
              <button
                onClick={() => dispatch(clearAll())}
                className="text-xs text-red-600 hover:underline font-medium"
              >
                Clear all
              </button>
            </div>
          </div>

          <div className="overflow-y-auto flex-1 divide-y divide-surface-100">
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => dispatch(markAsRead(notification.id))}
                  className={`p-4 hover:bg-surface-50 cursor-pointer transition-colors flex gap-3 ${
                    !notification.isRead ? 'bg-brand-50/30' : ''
                  }`}
                >
                  <div className="mt-1 shrink-0">
                    {iconMap[notification.type]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${!notification.isRead ? 'font-semibold text-surface-900' : 'text-surface-700'}`}>
                      {notification.title}
                    </p>
                    <p className="text-xs text-surface-500 mt-0.5 line-clamp-2">
                      {notification.message}
                    </p>
                    <div className="flex items-center mt-2 text-[10px] text-surface-400">
                      <Clock className="w-3 h-3 mr-1" />
                      {formatDistanceToNow(new Date(notification.timestamp))} ago
                    </div>
                  </div>
                  {!notification.isRead && (
                    <div className="shrink-0 flex flex-col justify-center">
                      <div className="w-2 h-2 bg-brand-600 rounded-full" />
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <p className="text-sm text-surface-500">No new notifications</p>
              </div>
            )}
          </div>

          <div className="p-3 border-t border-surface-100 text-center bg-surface-50/50">
            <button className="text-sm text-surface-600 font-medium hover:text-brand-600">
              View all notification history
            </button>
          </div>
        </Card>
      )}
    </div>
  );
};
