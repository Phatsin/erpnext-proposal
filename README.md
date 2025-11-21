# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# 🚀 ERPNext Presentation Deck

โปรเจกต์ React สำหรับสร้างสไลด์นำเสนอ ERPNext ที่ทันสมัยและ Interactive โดยใช้ Tailwind CSS และ Lucide React

## 📋 สิ่งที่ต้องเตรียม (Prerequisites)
* **Node.js** (แนะนำเวอร์ชัน 18 ขึ้นไป)
* Terminal หรือ Command Prompt

---

## 🛠️ ขั้นตอนการติดตั้ง (Installation Guide)

### 1. สร้างโปรเจกต์ใหม่
รันคำสั่งนี้เพื่อสร้างโปรเจกต์ React ด้วย Vite
*(หมายเหตุ: หากระบบถาม `Use rolldown-vite?` ให้เลือก **No**)*

```bash
npm create vite@latest erpnext-perposal -- --template react
```

### 2. เข้าสู่โฟลเดอร์และติดตั้งระบบพื้นฐาน

```bash
cd erpnext-perposal
npm install
```

### 3. ติดตั้ง Tailwind CSS (v3 Stable)

เราใช้เวอร์ชัน 3 เพื่อความเสถียรสูงสุดและเข้ากันได้กับ Config มาตรฐาน

```bash
npm install -D tailwindcss@3 postcss autoprefixer
```

### 4. ติดตั้ง Icon Library

ใช้ Lucide React สำหรับไอคอนประกอบสไลด์

```bash
npm install lucide-react
```

-----

## ⚙️ การตั้งค่าระบบ (Configuration)

เนื่องจากติดตั้งแบบ Manual เพื่อป้องกัน Error ให้สร้าง/แก้ไขไฟล์เหล่านี้ด้วยตนเอง:

### 1. สร้างไฟล์ `tailwind.config.js`

สร้างไฟล์นี้ไว้ที่หน้าแรกสุด (ระดับเดียวกับ `package.json`) และวางโค้ดนี้:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 2. สร้างไฟล์ `postcss.config.js`

สร้างไฟล์นี้ไว้ที่หน้าแรกสุดเช่นกัน:

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### 3. ตั้งค่า CSS (`src/index.css`)

เข้าไปที่โฟลเดอร์ `src` เปิดไฟล์ `index.css` ลบของเดิมทิ้งทั้งหมด แล้ววางโค้ดนี้:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

-----

## ▶️ เริ่มต้นใช้งาน (Running)

เมื่อตั้งค่าทุกอย่างเสร็จแล้ว ให้รันคำสั่งนี้เพื่อเปิดหน้าเว็บ:

```bash
npm run dev
```

คลิกที่ลิงก์ใน Terminal (เช่น `http://localhost:5173`) เพื่อดูผลลัพธ์

-----

## 📂 โครงสร้างไฟล์สำคัญ

  * `src/PresentationDeck.jsx` - ไฟล์หลักที่เก็บโค้ดสไลด์ทั้งหมด
  * `src/App.jsx` - จุดเรียกใช้งาน PresentationDeck

---

## 📦 การ Build และ Deploy (Production)

### 1. การสร้างไฟล์สำหรับใช้งานจริง (Build)
รันคำสั่งนี้เพื่อแปลงโค้ด React ให้เป็นไฟล์เว็บไซต์ปกติ (HTML/CSS/JS):

```bash
npm run build
```

### 2. การนำขึ้นใช้งาน (Deploy)
ใช้งานโฟลเดอร์ `dist`
