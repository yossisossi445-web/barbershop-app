
import { KPISection } from '@/components/dashboard/KPISection';
import { AppointmentActions } from '@/components/admin/AppointmentActions';

export default function Dashboard() {
  return (
    <div className="min-h-screen p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">שלום, מנהל</h1>
        <p className="text-gray-500">סקירה כללית של המספרה שלך להיום</p>
      </header>

      <KPISection />

      <section className="mt-12 bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-xl font-semibold">תורים להיום</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">תור חדש +</button>
        </div>
        <table className="w-full text-right">
          <thead className="bg-gray-50 text-gray-500 text-sm">
            <tr>
              <th className="p-4">שעה</th>
              <th className="p-4">לקוח</th>
              <th className="p-4">ספר</th>
              <th className="p-4">שירות</th>
              <th className="p-4">סטטוס</th>
              <th className="p-4">פעולות</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map(i => (
              <tr key={i} className="border-t hover:bg-gray-50 transition">
                <td className="p-4 font-medium">10:30</td>
                <td className="p-4">אורי זיו</td>
                <td className="p-4">אבי הספר</td>
                <td className="p-4">תספורת גברים</td>
                <td className="p-4">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">מאושר</span>
                </td>
                <td className="p-4">
                  <AppointmentActions appointmentId={i.toString()} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
