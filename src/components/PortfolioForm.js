// src/components/PortfolioForm.js
"use client";
import { useForm } from "react-hook-form";
import usePortfolioStore from "@/store/portfolioStore";
import Link from 'next/link';

export default function PortfolioForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const addPortfolio = usePortfolioStore((s) => s.addPortfolio);

  const onSubmit = (data) => {
    addPortfolio(data);
    alert("บันทึกข้อมูลสำเร็จ ✅");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>ฟอร์มกรอกข้อมูล Portfolio</h2>
      
      <label>ชื่อ: <input placeholder="ชื่อ" {...register("firstName", { required: "กรุณากรอกชื่อ" })} /></label>
      {errors.firstName && <p style={{ color: 'red', fontSize: '0.8rem' }}>{errors.firstName.message}</p>}

      <label>นามสกุล: <input placeholder="นามสกุล" {...register("lastName", { required: "กรุณากรอกนามสกุล" })} /></label>
      {errors.lastName && <p style={{ color: 'red', fontSize: '0.8rem' }}>{errors.lastName.message}</p>}

      <label>ที่อยู่: <input placeholder="ที่อยู่" {...register("address", { required: "กรุณากรอกที่อยู่" })} /></label>
      {errors.address && <p style={{ color: 'red', fontSize: '0.8rem' }}>{errors.address.message}</p>}

      <label>เบอร์โทร: <input placeholder="เบอร์โทร" {...register("phone", {
          required: "กรุณากรอกเบอร์โทร",
          pattern: { value: /^[0-9]{10}$/, message: "เบอร์โทรต้องมี 10 หลัก" }
        })} /></label>
      {errors.phone && <p style={{ color: 'red', fontSize: '0.8rem' }}>{errors.phone.message}</p>}

      <label>โรงเรียน: <input placeholder="โรงเรียน" {...register("school", { required: "กรุณากรอกโรงเรียน" })} /></label>
      {errors.school && <p style={{ color: 'red', fontSize: '0.8rem' }}>{errors.school.message}</p>}

      <label>GPA: <input placeholder="GPA" type="number" step="0.01" {...register("gpa", {
          required: "กรุณากรอก GPA",
          min: { value: 0, message: "ต้องมากกว่าหรือเท่ากับ 0" },
          max: { value: 4, message: "ต้องไม่เกิน 4" }
        })} /></label>
      {errors.gpa && <p style={{ color: 'red', fontSize: '0.8rem' }}>{errors.gpa.message}</p>}

      <label>ความสามารถพิเศษ: <input placeholder="ความสามารถพิเศษ" {...register("talent")} /></label>
      
      <label>เหตุผลในการสมัคร: <textarea placeholder="เหตุผลในการสมัคร" {...register("reason", { required: "กรุณากรอกเหตุผล" })} ></textarea></label>
      {errors.reason && <p style={{ color: 'red', fontSize: '0.8rem' }}>{errors.reason.message}</p>}

      <label>สาขาที่เลือก: <input placeholder="สาขาที่เลือก" {...register("major", { required: "กรุณากรอกสาขา" })} /></label>
      {errors.major && <p style={{ color: 'red', fontSize: '0.8rem' }}>{errors.major.message}</p>}

      <label>มหาวิทยาลัย: <input placeholder="มหาวิทยาลัย" {...register("university", { required: "กรุณากรอกมหาวิทยาลัย" })} /></label>
      {errors.university && <p style={{ color: 'red', fontSize: '0.8rem' }}>{errors.university.message}</p>}
      
      <button type="submit" style={{ padding: '10px 15px', backgroundColor: 'blue', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
        บันทึกข้อมูล
      </button>
      <Link href="/">
        <button style={{ padding: '10px 15px', width: '100%', backgroundColor: 'gray', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '5px' }}>
          กลับหน้าหลัก
        </button>
      </Link>
    </form>
  );
}