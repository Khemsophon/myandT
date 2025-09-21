// src/store/portfolioStore.js
import { create } from 'zustand';

// สร้าง Store เพื่อเก็บ Array ของข้อมูล Portfolio
const usePortfolioStore = create((set) => ({
  portfolios: [], // State เริ่มต้นเป็น Array ว่าง
  addPortfolio: (portfolioData) =>
    set((state) => ({
      // เพิ่มข้อมูลใหม่เข้าไปใน Array พร้อมกับ ID ที่ไม่ซ้ำกัน
      portfolios: [...state.portfolios, { ...portfolioData, id: Date.now() }],
    })),
}));

export default usePortfolioStore;