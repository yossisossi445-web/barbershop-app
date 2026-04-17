
import React from 'react';
import { Users, Scissors, Calendar, DollarSign } from 'lucide-react';

export const KPISection = () => {
  const kpis = [
    { title: "תורים היום", value: "12", icon: Calendar, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "הכנסות היום", value: "₪2,450", icon: DollarSign, color: "text-green-600", bg: "bg-green-100" },
    { title: "לקוחות רשומים", value: "450", icon: Users, color: "text-purple-600", bg: "bg-purple-100" },
    { title: "ספרים פעילים", value: "4", icon: Scissors, color: "text-orange-600", bg: "bg-orange-100" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4" dir="rtl">
      {kpis.map((kpi, idx) => (
        <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
          <div className={`p-3 rounded-lg ${kpi.bg}`}>
            <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
          </div>
          <div>
            <p className="text-sm text-gray-500">{kpi.title}</p>
            <p className="text-2xl font-bold">{kpi.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
