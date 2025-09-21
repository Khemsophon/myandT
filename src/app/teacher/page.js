// src/app/teacher/page.js
"use client";
import usePortfolioStore from '@/store/portfolioStore';
import Link from 'next/link';

export default function TeacherPage() {
  const portfolios = usePortfolioStore((state) => state.portfolios);

  return (
    <div style={{ padding: '20px' }}>
      <h1>ข้อมูล Portfolio ทั้งหมด 📊</h1>
      {/* ... โค้ดส่วนตารางแสดงข้อมูล ... */}
      <table>
        <thead>
          {/* ... */}
        </thead>
        <tbody>
          {portfolios.map(p => (
            <tr key={p.id}>
              {/* ... */}
              <td>
                <Link href={`/teacher/${p.id}`}>ดู</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}