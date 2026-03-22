import React from 'react';
import { Card, CardContent } from '../../../shared/components/ui/Card';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend: string;
  trendDown?: boolean;
}

export const StatCard: React.FC<StatCardProps> = React.memo(({ title, value, icon, trend, trendDown }) => {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-surface-500">{title}</p>
            <h3 className="text-2xl font-bold text-surface-900 mt-2">{value}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-surface-50 flex items-center justify-center">
            {icon}
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
          <span className={`font-medium ${trendDown ? 'text-red-600' : 'text-emerald-600'}`}>
            {trend}
          </span>
          <span className="text-surface-500 ml-2">vs last month</span>
        </div>
      </CardContent>
    </Card>
  );
});

StatCard.displayName = 'StatCard';
