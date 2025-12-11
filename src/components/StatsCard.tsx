import React from "react";

interface StatsCardProps {
  total: number;
  active: number;
  completed: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ total, active, completed }) => {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="text-center p-3 bg-blue-50 rounded">
        <div className="text-2xl font-bold text-blue-600">{total}</div>
        <div className="text-sm text-gray-600">Total</div>
      </div>
      <div className="text-center p-3 bg-yellow-50 rounded">
        <div className="text-2xl font-bold text-yellow-600">{active}</div>
        <div className="text-sm text-gray-600">Active</div>
      </div>
      <div className="text-center p-3 bg-green-50 rounded">
        <div className="text-2xl font-bold text-green-600">{completed}</div>
        <div className="text-sm text-gray-600">Completed</div>
      </div>
    </div>
  );
};

export default StatsCard;
