import React from 'react';
import { Edit2, Trash2, MoreVertical } from 'lucide-react';
import { User } from '../../../shared/types';
import { TableRow, TableCell } from '../../../shared/components/ui/Table';
import { Badge } from '../../../shared/components/ui/Badge';
import { formatDistanceToNow } from '../../../shared/utils/dateUtils';

interface UserRowProps {
  user: User;
}

export const UserRow: React.FC<UserRowProps> = React.memo(({ user }) => {
  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold shrink-0">
            {user.name.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-surface-900">{user.name}</p>
            <p className="text-sm text-surface-500">{user.email}</p>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <Badge variant={user.role === 'Admin' ? 'info' : 'default'}>
          {user.role}
        </Badge>
      </TableCell>
      <TableCell>
        <Badge variant={user.status === 'Active' ? 'success' : 'danger'}>
          {user.status}
        </Badge>
      </TableCell>
      <TableCell className="text-surface-500 text-sm">
        {formatDistanceToNow(new Date(user.lastLogin))} ago
      </TableCell>
      <TableCell className="text-right">
        <div className="flex items-center justify-end gap-2">
          <button title="Edit User" className="p-1 text-surface-400 hover:text-brand-600 rounded">
            <Edit2 className="w-4 h-4" />
          </button>
          <button title="Delete User" className="p-1 text-surface-400 hover:text-red-600 rounded">
            <Trash2 className="w-4 h-4" />
          </button>
          <button title="More Options" className="p-1 text-surface-400 hover:text-surface-900 rounded">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </TableCell>
    </TableRow>
  );
});

UserRow.displayName = 'UserRow';
