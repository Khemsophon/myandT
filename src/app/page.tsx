import Link from 'next/link';

export default function HomePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', textAlign: 'center' }}>
      <h1>ระบบจัดการ Portfolio สำหรับ TCAS69</h1>
      <p>กรุณาเลือกหน้าที่ต้องการใช้งาน</p>
      <div style={{ marginTop: '20px' }}>
        <Link href="/portfolio" style={{ marginRight: '10px' }}>
          <button style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
            เข้าสู่หน้าฟอร์ม Portfolio
          </button>
        </Link>
        <Link href="/teacher">
          <button style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
            เข้าสู่หน้าสำหรับอาจารย์
          </button>
        </Link>
      </div>
    </div>
  );
}