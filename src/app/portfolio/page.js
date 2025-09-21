// src/app/portfolio/page.js
"use client";
import PortfolioForm from "@/components/PortfolioForm";
import Link from 'next/link';

export default function StudentPortfolioPage() {
  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1 style={{ marginBottom: '20px' }}>ฟอร์ม Portfolio สำหรับสมัคร TCAS69</h1>
      <PortfolioForm />
      <div style={{ marginTop: '20px' }}>
        <Link href="/">
          <button>กลับหน้าแรก</button>
        </Link>
      </div>
    </div>
  );
}