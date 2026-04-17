
import React, { useState } from 'react';
import { MoreVertical, User, Edit, RefreshCw, Bell, Trash, Check, X, Clock, HelpCircle } from 'lucide-react';

export const AppointmentActions = ({ appointmentId }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuOptions = [
    { label: "פרטי התור", icon: User, action: () => console.log("Details") },
    { label: "ערוך תור", icon: Edit, action: () => console.log("Edit") },
    { 
      label: "שנה סטטוס", 
      icon: RefreshCw, 
      submenu: [
        { label: "מאושר", icon: Check, color: "text-green-600" },
        { label: "הושלם", icon: Clock, color: "text-blue-600" },
        { label: "בוטל", icon: X, color: "text-red-600" },
        { label: "לא הגיע", icon: HelpCircle, color: "text-gray-600" }
      ]
    },
    { label: "שלח תזכורת", icon: Bell, action: () => console.log("Reminder") },
    { label: "מחק תור", icon: Trash, action: () => console.log("Delete"), color: "text-red-600" },
  ];

  return (
    <div className="relative" dir="rtl">
      <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-gray-100 rounded-full transition">
        <MoreVertical className="w-5 h-5 text-gray-500" />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-56 bg-white border rounded-lg shadow-xl z-50 py-2">
          {menuOptions.map((opt, i) => (
            <div key={i}>
              <button 
                className={`w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50 ${opt.color || 'text-gray-700'}`}
                onClick={opt.action}
              >
                <opt.icon className="w-4 h-4" />
                <span>{opt.label}</span>
              </button>
              {opt.submenu && (
                <div className="bg-gray-50 px-6 py-1 border-y">
                   {opt.submenu.map((sub, j) => (
                     <button key={j} className={`w-full text-right py-1 text-xs ${sub.color}`}>
                       • {sub.label}
                     </button>
                   ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
