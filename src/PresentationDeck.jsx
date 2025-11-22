import React, { useState } from 'react';
import { 
    // ควบคุมหลัก
    ChevronLeft, ChevronRight, ChevronDown, ChevronUp, MessageSquare,
    
    // สัญลักษณ์ทั่วไป
    Check, X, AlertTriangle, TrendingUp, Zap, Lock, Settings, Globe, Server, Rocket, PieChart, PenTool, Scale, Printer, Headphones, ShieldCheck, GraduationCap, BookOpen, Video, Github, Facebook,
    
    // โมดูลต่างๆ
    Users, FileText, ShoppingCart, Briefcase, Package, Database, 
    Truck, Wrench, Layers, ClipboardCheck
} from 'lucide-react';

const PresentationDeck = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [expandedExplanation, setExpandedExplanation] = useState(false);
    const [showMenu, setShowMenu] = useState(false);

    const slides = [

    // Slide 1: Title (The WOW Opening)
    {
        title: "ERPNext Proposal",
        subtitle: "The Operating System for Business",
        explanation: "เปิดตัว: เน้นความทันสมัย นี่คือ 'ระบบปฏิบัติการ' ที่เราปรับแต่งเองได้โดยไม่ต้องใช้ Programmer",
        detailedExplanation: `
            <strong>Key Message:</strong><br/>
            เปลี่ยนภาพจำของ ERP ที่ดู "แก่-ยาก-แพง" ให้กลายเป็น "ทันสมัย-ยืดหยุ่น-คุ้มค่า"<br/>
            
            <strong>3 Power Words:</strong><br/>
            1. <strong>Freedom:</strong> อิสระจากค่า License และ Vendor Lock-in<br/>
            2. <strong>Control:</strong> ข้อมูลเป็นของเรา 100%<br/>
            3. <strong>Agility:</strong> ปรับแต่งหน้าจอและ Workflow ได้เอง (Low-Code) ไม่ต้องรอ IT <br/><br/>
            
            <strong>Opening Hook:</strong> "ไม่ใช่แค่ Software แต่เป็น 'อิสรภาพ' ในการบริหารธุรกิจ ที่เรากำหนดเองได้"
        `,
        content: (
            // แก้ไข: ใช้ min-h-full, justify-center, และ pb-20 เพื่อรองรับ Mobile Scrolling
            <div className="flex flex-col items-center justify-center min-h-full relative overflow-hidden px-4 pb-20 pt-4 md:pt-0">
            
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-48 h-48 md:w-64 md:h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000 pointer-events-none"></div>

            {/* Main Content */}
            <div className="relative z-10 text-center space-y-4 md:space-y-6 max-w-5xl w-full">
                
                {/* Logo Area */}
                <div className="relative group cursor-pointer mb-4 md:mb-6 transform hover:scale-105 transition-all duration-500 scale-90 md:scale-100">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                    <div className="relative px-6 py-4 md:px-8 md:py-6 bg-white ring-1 ring-gray-900/5 rounded-full flex items-center justify-center space-x-4 md:space-x-6 shadow-2xl">
                        <div className="relative">
                            <div className="absolute inset-0 bg-blue-100 rounded-full filter blur-md opacity-0 group-hover:opacity-50 transition-opacity"></div>
                            <Globe size={40} className="text-blue-600 relative z-10 animate-[spin_10s_linear_infinite] md:w-12 md:h-12" />
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <Zap size={24} className="text-yellow-500 animate-bounce drop-shadow-md md:w-8 md:h-8" />
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-purple-100 rounded-full filter blur-md opacity-0 group-hover:opacity-50 transition-opacity"></div>
                            <Server size={40} className="text-purple-600 relative z-10 animate-pulse md:w-12 md:h-12" />
                        </div>
                    </div>
                </div>

                {/* Headline */}
                <div className="space-y-2 px-2">
                    <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight">
                        <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent bg-300% animate-gradient">
                        ERPNext
                        </span>
                    </h1>
                    <p className="text-lg md:text-3xl text-gray-600 font-light">
                        ระบบบริหารธุรกิจครบวงจร <span className="font-semibold text-gray-800 block md:inline mt-1 md:mt-0">ที่เรากำหนดเองได้</span>
                    </p>
                </div>

                {/* Module Pills */}
                <div className="flex flex-wrap justify-center gap-2 py-2 px-2">
                {["บัญชี", "สต๊อก", "CRM", "ผลิต", "HR", "เว็บไซต์"].map((mod, i) => (
                    <span key={i} className="px-3 py-1 md:px-4 md:py-1.5 bg-white border border-gray-200 rounded-full text-xs md:text-sm font-medium text-gray-600 shadow-sm hover:shadow-md hover:border-blue-300 hover:text-blue-600 transition-all cursor-default select-none whitespace-nowrap">
                    {mod}
                    </span>
                ))}
                </div>

                {/* Hero Card */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mt-4 w-full px-2 md:px-0 shrink-0">
                    <div className="bg-gradient-to-br from-white to-blue-50 p-4 md:p-6 rounded-xl md:rounded-2xl shadow border border-blue-100 backdrop-blur-sm hover:shadow-lg transition-all group text-left flex md:block items-center md:items-start">
                        <div className="flex items-center md:items-start w-full">
                            <div className="bg-blue-600 text-white p-2 md:p-3 rounded-lg mr-3 md:mr-4 shadow-md group-hover:scale-110 transition-transform shrink-0">
                                <ShieldCheck size={20} className="md:w-6 md:h-6" />
                            </div>
                            <div>
                                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-0.5 md:mb-1">อิสระ 100%</h3>
                                <p className="text-xs md:text-sm text-gray-600 leading-tight md:leading-relaxed">
                                    Open Source เต็มรูปแบบ<br className="hidden md:block"/>
                                    <span className="text-blue-700 font-semibold block md:inline mt-0.5 md:mt-0">ไม่มีค่า License & Vendor Lock-in</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-white to-purple-50 p-4 md:p-6 rounded-xl md:rounded-2xl shadow border border-purple-100 backdrop-blur-sm hover:shadow-lg transition-all group text-left flex md:block items-center md:items-start">
                        <div className="flex items-center md:items-start w-full">
                            <div className="bg-purple-600 text-white p-2 md:p-3 rounded-lg mr-3 md:mr-4 shadow-md group-hover:scale-110 transition-transform shrink-0">
                                <Wrench size={20} className="md:w-6 md:h-6" />
                            </div>
                            <div>
                                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-0.5 md:mb-1">ปรับแต่งง่าย (Low-Code)</h3>
                                <p className="text-xs md:text-sm text-gray-600 leading-tight md:leading-relaxed">
                                    เพิ่มฟิลด์/แก้หน้าจอ ได้เองทันที<br className="hidden md:block"/>
                                    <span className="text-purple-700 font-semibold block md:inline mt-0.5 md:mt-0">ไม่ต้องพึ่ง Programmer</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            </div>
        )
    },

    // Slide 2: Pain Points
    {
        title: "ทำไมธุรกิจถึงสะดุด? (Pain Points)",
        explanation: "ปัญหาที่เจอบ่อยๆ เช่น ข้อมูลไม่ตรงกัน หรือการต้องกรอกข้อมูลซ้ำซ้อนในหลายโปรแกรม",
        detailedExplanation: `
            <strong>การนำเสนอ:</strong><br/>
            หัวใจสำคัญ - "ใช่เลย! นี่แหละปัญหาที่เราเจอ"<br/><br/>
            
            <strong>6 ปัญหาหลัก:</strong><br/>
            1. <strong>ข้อมูลกระจัดกระจาย</strong> - ยกตัวอย่าง: ฝ่ายขายบันทึกใน Excel, บัญชีใช้โปรแกรมอื่น, คลังใช้อีกโปรแกรม<br/>
            2. <strong>ข้อมูลไม่ทันเหตุการณ์</strong> - เจ้าของต้องรอ 3-5 วันถึงเห็นรายงาน<br/>
            3. <strong>ค่าใช้จ่ายสูง</strong> - License ปีละหลักแสน + ค่าบำรุงรักษา<br/>
            4. <strong>ติด Vendor</strong> - ข้อมูลเปลี่ยนไม่ได้ ต้องต่ออายุทุกปี<br/>
            5. <strong>ปรับแต่งยาก</strong> - ต้องจ้างผู้พัฒนา ค่าใช้จ่ายสูง<br/>
            6. <strong>งานซ้ำซ้อน</strong> - เสียเวลา 2-3 ชม./วัน<br/><br/>
        `,
        content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 overflow-y-auto max-h-full pb-4">
            {[
                { t: "ข้อมูลกระจัดกระจาย", d: "ใช้หลายโปรแกรม ข้อมูลไม่เชื่อมโยง ต้องกรอกซ้ำซ้อน" },
                { t: "ข้อมูลไม่ Real-time", d: "สรุปข้อมูลล่าช้า ตัดสินใจไม่ทันสถานการณ์" },
                { t: "ค่าใช้จ่ายสูง", d: "ค่าลิขสิทธิ์แพง หรือต้องจ้าง Vendor ดูแลตลอด" },
                { t: "ผูกขาด Vendor", d: "เปลี่ยนระบบยาก ข้อมูลติดอยู่กับโปรแกรมเดิม" },
                { t: "ระบบเก่าไม่ยืดหยุ่น", d: "ปรับแต่งยาก ขยายฟีเจอร์ไม่ได้ หรือต้องจ่ายเพิ่ม" },
                { t: "งานซ้ำซ้อน", d: "เสียเวลากับการ Export-Import ข้อมูลระหว่างฝ่าย" }
            ].map((item, idx) => (
                <div key={idx} className="bg-red-50 p-4 md:p-5 rounded-lg border-l-4 border-red-500 flex items-start hover:shadow-lg transition">
                <X className="text-red-500 mt-1 mr-3 flex-shrink-0" size={20} />
                <div>
                    <h3 className="font-bold text-base md:text-lg text-red-800 mb-1">{item.t}</h3>
                    <p className="text-gray-600 text-xs md:text-sm">{item.d}</p>
                </div>
                </div>
            ))}
            </div>
        )
    },
    // Slide 3: Solution
    {
        title: "ERPNext คือคำตอบ",
        explanation: "ทางออกที่ตอบโจทย์: ระบบเดียวครบทุกฟังก์ชัน (All-in-One), อิสระด้วย Open Source, และปรับแต่งได้ตามธุรกิจ",
        detailedExplanation: `
            <strong>ทำไมต้อง ERPNext?</strong><br/>
            นี่คือระบบบริหารธุรกิจครบวงจรที่ออกแบบมาเพื่อองค์กรทุกขนาด  ให้เราจัดการทุกอย่างในระบบเดียว:<br/><br/>
            
            <strong>1. ครบจบในที่เดียว (All-in-One):</strong><br/>
            • รวมบัญชี, สต๊อก, ขาย, ผลิต, บุคคล และ CRM ไว้ด้วยกัน <br/>
            • ลดงานซ้ำซ้อน ไม่ต้องใช้หลายโปรแกรมให้ยุ่งยาก <br/><br/>
            
            <strong>2. พลังของ Open Source:</strong><br/>
            • <strong>โปร่งใส & ประหยัด:</strong> ไม่มีค่า License แอบแฝง และไม่มีค่าใช้จ่ายรายปีแพงๆ <br/>
            • <strong>ไม่ผูกขาด (No Vendor Lock-in):</strong> หมดกังวลเรื่องย้ายข้อมูล หรือถูกบีบจากผู้ให้บริการรายเดียว <br/>
            • <strong>ตรวจสอบได้:</strong> Source Code เปิดเผย ให้เราแก้ไขและต่อยอดได้เต็มที่ <br/><br/>
            
            <strong>3. ยืดหยุ่นและเติบโตได้จริง:</strong><br/>
            • <strong>ปรับแต่งง่าย:</strong> เพิ่มฟิลด์ หรือปรับ Workflow ให้ตรงกับการทำงานจริงของธุรกิจ <br/>
            • <strong>Scalable:</strong> รองรับตั้งแต่ SMEs เล็กๆ ไปจนถึงองค์กรขนาดใหญ่ <br/>
            • <strong>Support:</strong> มั่นใจด้วย Community ผู้เชี่ยวชาญและนักพัฒนาทั่วโลก
        `,
        content: (
            <div className="space-y-4 md:space-y-6 h-full overflow-y-auto pb-4">
            <div className="bg-blue-50 p-4 md:p-8 rounded-xl border border-blue-100 text-center">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                ระบบบริหารธุรกิจครบวงจร สำหรับผู้ประกอบการทุกขนาด
                </h3>
                <p className="text-sm md:text-lg text-gray-600 leading-relaxed">
                จัดการบัญชี • สต๊อก • ขาย • ผลิต • บุคคล • CRM ในระบบเดียว
                </p>
                <div className="mt-4 inline-block bg-white px-4 py-2 rounded-full text-xs md:text-sm text-blue-600 font-semibold shadow-sm">
                🚀 ลดงานซ้ำซ้อน ต่อยอดธุรกิจและเติบโตได้จริง
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-md text-center border-t-4 border-green-500 hover:shadow-xl transition group flex md:block items-center">
                <div className="group-hover:scale-110 transition-transform duration-300 mr-4 md:mr-0 flex-shrink-0">
                    <Check className="text-green-500 mx-auto md:mb-4" size={32} />
                </div>
                <div className="text-left md:text-center">
                    <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">ฟรีและ Open Source</h3>
                    <p className="text-gray-600 text-xs md:text-sm">
                        ไม่มีค่าลิขสิทธิ์แพง ไม่ผูกขาด Vendor และไม่มีค่าใช้จ่ายแอบแฝง
                    </p>
                </div>
                </div>
                
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-md text-center border-t-4 border-purple-500 hover:shadow-xl transition group flex md:block items-center">
                <div className="group-hover:scale-110 transition-transform duration-300 mr-4 md:mr-0 flex-shrink-0">
                    <Settings className="text-purple-500 mx-auto md:mb-4" size={32} />
                </div>
                <div className="text-left md:text-center">
                    <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">ปรับแต่ง & ขยายได้</h3>
                    <p className="text-gray-600 text-xs md:text-sm">
                        ปรับ Workflow ตามการทำงานจริง รองรับทั้ง SMEs และองค์กรใหญ่
                    </p>
                </div>
                </div>
                
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-md text-center border-t-4 border-blue-500 hover:shadow-xl transition group flex md:block items-center">
                <div className="group-hover:scale-110 transition-transform duration-300 mr-4 md:mr-0 flex-shrink-0">
                    <Lock className="text-blue-500 mx-auto md:mb-4" size={32} />
                </div>
                <div className="text-left md:text-center">
                    <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">ข้อมูลเป็นของเรา</h3>
                    <p className="text-gray-600 text-xs md:text-sm">
                        ควบคุมข้อมูลได้เอง 100% ความปลอดภัยครบ เลือกโฮสต์ได้อิสระ
                    </p>
                </div>
                </div>
            </div>
            </div>
        )
    },

    // Slide 4: Basic Concepts
    {
        title: "แนวคิดพื้นฐาน (Basic Concepts)",
        explanation: "พื้นฐานคำศัพท์ในระบบ เพื่อเข้าใจโครงสร้างข้อมูลหลักก่อนลงรายละเอียดโมดูล",
        detailedExplanation: `
            <strong>6 Concepts หลักที่ควรอธิบาย:</strong><br/><br/>
            
            1. <strong>Company</strong> - ระดับองค์กร<br/>
            • สามารถสร้างหลายบริษัทได้ (เหมาะกับ holding company)<br/>
            • แต่ละบริษัทมีบัญชีแยก แต่แชร์ master data<br/><br/>
            
            2. <strong>Customer & Supplier</strong> - คู่ค้า<br/>
            • เก็บข้อมูลได้ละเอียด: ที่อยู่หลายแห่ง, ผู้ติดต่อหลายคน<br/>
            • มี credit limit, payment terms<br/><br/>
            
            3. <strong>Item</strong> - สินค้า/บริการ<br/>
            • แยกเป็น Stock Item (มีสต๊อก) และ Non-Stock<br/>
            • มี variant (เช่น เสื้อ size S, M, L)<br/><br/>
            
            4. <strong>Account</strong> - บัญชี<br/>
            • โครงสร้างแบบ hierarchical (งบดุล > สินทรัพย์ > เงินสด)<br/>
            • อัพเดทอัตโนมัติจากการซื้อขาย<br/><br/>
            
            5. <strong>Address & Contact</strong><br/>
            • แยกจาก Customer/Supplier เพื่อความยืดหยุ่น<br/>
            • ผูกได้หลาย entity<br/><br/>
            
            6. <strong>Price List</strong><br/>
            • ตั้งราคาต่างกันตามกลุ่มลูกค้า<br/>
            • เช่น: ราคาปลีก, ราคาส่ง, ราคา VIP
        `,
        content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 overflow-y-auto max-h-full pb-4">
            {[
                {term: "Company", desc: "สร้างได้หลายบริษัทในระบบเดียว แชร์ข้อมูลลูกค้า/สินค้าได้", 
                    color: "border-blue-500", bgColor: "bg-blue-50"},
                {term: "Customer & Supplier", desc: "บันทึกข้อมูลติดต่อและที่อยู่ได้หลายรายการ", 
                    color: "border-orange-500", bgColor: "bg-orange-50"},
                {term: "Item", desc: "สินค้า/บริการ ระบุรหัสจัดการสต๊อกอัตโนมัติ", 
                    color: "border-green-500", bgColor: "bg-green-50"},
                {term: "Account", desc: "หมวดหมู่บัญชี (ลูกหนี้/เจ้าหนี้/ค่าใช้จ่าย)", 
                    color: "border-red-500", bgColor: "bg-red-50"},
                {term: "Address & Contact", desc: "จัดการที่อยู่และผู้ติดต่อแบบรวมศูนย์", 
                    color: "border-purple-500", bgColor: "bg-purple-50"},
                {term: "Price List", desc: "ตั้งราคาสินค้าตามกลุ่มลูกค้าหรือแคมเปญ", 
                    color: "border-pink-500", bgColor: "bg-pink-50"}
            ].map((item, idx) => (
                <div key={idx} className={`${item.bgColor} p-3 md:p-4 rounded-lg border-l-4 ${item.color} hover:shadow-md transition`}>
                <h3 className="font-bold text-base md:text-lg text-gray-800">{item.term}</h3>
                <p className="text-xs md:text-sm text-gray-600">{item.desc}</p>
                </div>
            ))}
            </div>
        )
    },

    // Slide 5: Module Accounting
    {
        title: "โมดูล: บัญชี (Accounting)",
        explanation: "ระบบบัญชีมาตรฐานสากล: ปิดงบอัตโนมัติ, รองรับหลายสกุลเงิน และวิเคราะห์ต้นทุนรายโครงการ (Cost Center) ได้ละเอียด",
        detailedExplanation: `
            <strong>ฟีเจอร์เด่น (Key Features):</strong><br/><br/>
            
            <strong>1. พื้นฐานที่แข็งแกร่ง (Core Accounting)</strong><br/>
            • <strong>Fiscal Year:</strong> หมดห่วงเรื่องปิดงบ ระบบจัดการยอดเปิด-ปิดให้อัตโนมัติ<br/>
            • <strong>Multi-Currency:</strong> ทำธุรกิจข้ามประเทศได้ง่าย ระบบแปลงค่าเงินให้ทันที<br/>
            • <strong>Journal Entry:</strong> เครื่องมือสำหรับนักบัญชี เพื่อปรับปรุงยอดได้อย่างอิสระและตรวจสอบได้<br/><br/>
            
            <strong>2. การควบคุมและการวิเคราะห์ (Control & Analysis)</strong><br/>
            • <strong>Cost Center:</strong> รู้ทันทีว่าโครงการไหนกำไร/ขาดทุน โดยดูแยกตามศูนย์ต้นทุน<br/>
            • <strong>Invoices:</strong> เชื่อมโยงงานขายและจัดซื้อเข้าสู่บัญชีทันที ลดการคีย์ข้อมูลซ้ำซ้อน
        `,
        content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 h-full overflow-y-auto pb-4">
            {/* Column 1: Setup & Core */}
            <div className="bg-blue-50 p-4 md:p-6 rounded-xl border-t-4 border-blue-600 space-y-3 md:space-y-4">
                <h3 className="font-bold text-blue-800 text-base md:text-lg flex items-center">
                <FileText className="mr-2" /> บันทึกและตั้งค่า (Setup)
                </h3>
                <ul className="space-y-2 md:space-y-3">
                <li className="bg-white p-3 rounded shadow-sm border border-blue-100">
                    <strong className="text-blue-700 block mb-1 text-sm md:text-base">Fiscal Year</strong>
                    <span className="text-xs md:text-sm text-gray-600">กำหนดปีงบการเงิน รองรับการโอนยอดเปิด-ปิดอย่างถูกต้องทุกปี</span>
                </li>
                <li className="bg-white p-3 rounded shadow-sm border border-blue-100">
                    <strong className="text-blue-700 block mb-1 text-sm md:text-base">Currency</strong>
                    <span className="text-xs md:text-sm text-gray-600">รองรับธุรกรรมหลายสกุลเงิน แปลงเป็นเงินสกุลหลักอัตโนมัติ</span>
                </li>
                <li className="bg-white p-3 rounded shadow-sm border border-blue-100">
                    <strong className="text-blue-700 block mb-1 text-sm md:text-base">Journal Entry</strong>
                    <span className="text-xs md:text-sm text-gray-600">บันทึกเดบิต/เครดิต เพื่อปรับยอดบัญชีในระบบอย่างมั่นใจ</span>
                </li>
                </ul>
            </div>

            {/* Column 2: Operations */}
            <div className="bg-indigo-50 p-4 md:p-6 rounded-xl border-t-4 border-indigo-600 space-y-3 md:space-y-4">
                <h3 className="font-bold text-indigo-800 text-base md:text-lg flex items-center">
                <TrendingUp className="mr-2" /> การดำเนินงาน (Operations)
                </h3>
                <ul className="space-y-2 md:space-y-3">
                <li className="bg-white p-3 rounded shadow-sm border border-indigo-100">
                    <strong className="text-indigo-700 block mb-1 text-sm md:text-base">Sales Invoice</strong>
                    <span className="text-xs md:text-sm text-gray-600">ใบแจ้งหนี้ลูกค้า ครบทั้งสินค้าและบริการ ติดตามสถานะง่าย</span>
                </li>
                <li className="bg-white p-3 rounded shadow-sm border border-indigo-100">
                    <strong className="text-indigo-700 block mb-1 text-sm md:text-base">Purchase Invoice</strong>
                    <span className="text-xs md:text-sm text-gray-600">ใบแจ้งหนี้จากซัพพลายเออร์ ช่วยควบคุมต้นทุนและเตรียมชำระหนี้</span>
                </li>
                <li className="bg-white p-3 rounded shadow-sm border border-indigo-100">
                    <strong className="text-indigo-700 block mb-1 text-sm md:text-base">Cost Center</strong>
                    <span className="text-xs md:text-sm text-gray-600">แยกต้นทุนรายโครงการ/กลุ่มธุรกิจ เพื่อวิเคราะห์ค่าใช้จ่ายแม่นยำ</span>
                </li>
                </ul>
            </div>
            </div>
        )
    },

    // Slide 6: Module Selling (CRM)
    {
        title: "โมดูล: การขายและ CRM (Selling)",
        explanation: "บริหารงานขายครบวงจร: ตั้งแต่จัดการลูกค้าเป้าหมาย (Lead) จนถึงปิดการขาย (Sales Order) พร้อมเครื่องมือวิเคราะห์ทีมขาย",
        detailedExplanation: `
            <strong>Sales Cycle (วงจรการขาย):</strong><br/>
            ระบบออกแบบมาให้รองรับ Flow การทำงานจริงของทีมขาย:<br/><br/>
            
            <strong>1. Pre-Sales (ช่วงก่อนขาย):</strong><br/>
            • <strong>Lead & Opportunity:</strong> เก็บตกทุกโอกาส ไม่ให้ลูกค้ารายไหนหลุดมือ ติดตามสถานะได้ว่าใคร Hot/Cold<br/>
            • <strong>Quotation:</strong> ออกใบเสนอราคาได้รวดเร็ว ดึงข้อมูลสินค้าจาก Stock ได้ทันที<br/><br/>
            
            <strong>2. Sales Execution (ช่วงปิดการขาย):</strong><br/>
            • <strong>Sales Order:</strong> เมื่อลูกค้าตกลง ระบบจะจองสินค้าใน Stock ทันที เพื่อป้องกันการขายเกิน (Overselling) และใช้อ้างอิงตอนส่งของ<br/><br/>
            
            <strong>3. Sales Management (การบริหารทีม):</strong><br/>
            • ตั้งเป้าหมาย (Target) ได้ละเอียด: แยกตาม <strong>พนักงาน (Sales Person)</strong>, <strong>พื้นที่ (Territory)</strong> หรือ <strong>กลุ่มลูกค้า (Customer Group)</strong><br/>
            • มีระบบจัดการ <strong>Sales Partner</strong> (ตัวแทนจำหน่าย) เพื่อขยายช่องทางการขาย
        `,
        content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 h-full overflow-y-auto pb-4">
            {/* Left: Process Flow */}
            <div className="bg-purple-50 p-4 md:p-6 rounded-2xl border-l-8 border-purple-600 space-y-3 md:space-y-4">
                <h3 className="font-bold text-purple-800 text-base md:text-lg flex items-center mb-2">
                <ShoppingCart className="mr-2"/> กระบวนการขาย (Sales Flow)
                </h3>
                <div className="space-y-2 md:space-y-3">
                <div className="bg-white p-3 rounded shadow-sm border border-purple-100">
                    <strong className="text-purple-700 block mb-1 text-sm md:text-base">1. Lead & Opportunity</strong>
                    <span className="text-xs md:text-sm text-gray-600">บันทึกผู้สนใจและโอกาสขาย จัดการโอกาสทางธุรกิจตั้งแต่เริ่มต้นจนปิดดีล</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm border border-purple-100">
                    <strong className="text-purple-700 block mb-1 text-sm md:text-base">2. Quotation</strong>
                    <span className="text-xs md:text-sm text-gray-600">ใบเสนอราคา ระบุสินค้า/เงื่อนไข ส่งให้ลูกค้าเพื่อรอการตัดสินใจ</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm border border-purple-100">
                    <strong className="text-purple-700 block mb-1 text-sm md:text-base">3. Sales Order</strong>
                    <span className="text-xs md:text-sm text-gray-600">ใบยืนยันคำสั่งซื้อ ระบุสินค้า/ราคา/วันส่งมอบ ใช้เป็นฐานทำ Invoice</span>
                </div>
                </div>
            </div>

            {/* Right: Management & Strategy */}
            <div className="bg-indigo-50 p-4 md:p-6 rounded-2xl border-l-8 border-indigo-600 space-y-3 md:space-y-4">
                <h3 className="font-bold text-indigo-800 text-base md:text-lg flex items-center mb-2">
                <Users className="mr-2"/> การบริหารทีม (Management)
                </h3>
                <div className="space-y-2 md:space-y-3">
                <div className="bg-white p-3 rounded shadow-sm border-l-4 border-indigo-400">
                    <strong className="text-indigo-900 block text-sm">Customer Group</strong>
                    <span className="text-xs text-gray-600">จัดกลุ่มตามตลาด/ธุรกิจ ช่วยวิเคราะห์และตั้งเป้ายอดขายแม่นยำ</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm border-l-4 border-indigo-400">
                    <strong className="text-indigo-900 block text-sm">Territory</strong>
                    <span className="text-xs text-gray-600">แบ่งพื้นที่ขายตามภูมิศาสตร์ ตั้งเป้าหมายและติดตามผลแต่ละเขต</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm border-l-4 border-indigo-400">
                    <strong className="text-indigo-900 block text-sm">Sales Person</strong>
                    <span className="text-xs text-gray-600">พนักงานขายเจรจาปิดดีล ติดตามผลงานและเป้าหมายรายบุคคล</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm border-l-4 border-indigo-400">
                    <strong className="text-indigo-900 block text-sm">Sales Partner</strong>
                    <span className="text-xs text-gray-600">ตัวแทนจำหน่ายช่วยขายสินค้า (คิดค่าคอมมิชชั่น) ขยายช่องทางรวดเร็ว</span>
                </div>
                </div>
            </div>
            </div>
        )
    },

    // Slide 7: Module Buying
    {
        title: "โมดูล: การจัดซื้อ (Buying)",
        explanation: "ระบบจัดซื้อที่มีประสิทธิภาพ: ควบคุมตั้งแต่การขอซื้อ (Material Request) ไปจนถึงการเปิดใบสั่งซื้อ (PO) ให้ซัพพลายเออร์",
        detailedExplanation: `
            <strong>Flow การทำงาน:</strong><br/>
            1. <strong>ความต้องการ (Demand):</strong> เกิดจากฝ่ายผลิต (ต้องใช้วัตถุดิบ) หรือฝ่ายขาย (สินค้าหมด) -> เกิดเป็น <strong>Material Request</strong><br/>
            2. <strong>การสั่งซื้อ (Order):</strong> ฝ่ายจัดซื้อรวบรวมความต้องการ แล้วออก <strong>Purchase Order</strong> ส่งให้ Supplier<br/><br/>
            
            <strong>จุดเด่น:</strong><br/>
            • ลดความผิดพลาดในการสื่อสารกับ Supplier<br/>
            • ระบบสามารถสร้าง Material Request อัตโนมัติเมื่อของใกล้หมด (Re-order level)
        `,
        content: (
            <div className="flex flex-col justify-center h-full space-y-4 md:space-y-6 overflow-y-auto pb-4">
            {/* Material Request */}
            <div className="bg-white p-4 md:p-6 rounded-xl border-l-8 border-teal-400 shadow-md hover:shadow-lg transition">
                <div className="flex items-start">
                    <div className="bg-teal-100 p-2 md:p-3 rounded-full mr-3 md:mr-4 shrink-0">
                        <FileText className="text-teal-700" size={24}/>
                    </div>
                    <div>
                        <h3 className="font-bold text-teal-800 text-lg md:text-xl mb-1 md:mb-2">Material Request (ใบขอซื้อ/ขอเบิก)</h3>
                        <p className="text-gray-600 text-xs md:text-sm">
                        ใบขอซื้อ/ขอเบิกวัตถุดิบหรือสินค้า ออกโดยผู้ใช้หรือระบบอัตโนมัติ เพื่อแจ้งให้ซื้อสินค้าตามความจำเป็นของการผลิตหรือสต๊อก
                        </p>
                    </div>
                </div>
            </div>

            {/* Arrow Down */}
            <div className="flex justify-center">
                <div className="bg-gray-100 p-2 rounded-full">
                    <ChevronDown className="text-gray-400" size={20}/>
                </div>
            </div>

            {/* Purchase Order */}
            <div className="bg-white p-4 md:p-6 rounded-xl border-l-8 border-teal-600 shadow-md hover:shadow-lg transition">
                <div className="flex items-start">
                    <div className="bg-teal-100 p-2 md:p-3 rounded-full mr-3 md:mr-4 shrink-0">
                        <ShoppingCart className="text-teal-700" size={24}/>
                    </div>
                    <div>
                        <h3 className="font-bold text-teal-800 text-lg md:text-xl mb-1 md:mb-2">Purchase Order (ใบสั่งซื้อ)</h3>
                        <p className="text-gray-600 text-xs md:text-sm">
                        ใบสั่งซื้อสินค้าหรือบริการจากซัพพลายเออร์ สรุปจำนวน ราคา และเงื่อนไขการจัดส่งได้ครบถ้วนในระบบเดียว
                        </p>
                    </div>
                </div>
            </div>
            </div>
        )
    },

    // Slide 8: Module Stock
    {
        title: "โมดูล: สต๊อกสินค้า (Inventory)",
        explanation: "หัวใจของธุรกิจ: ติดตามสินค้า Real-time, รองรับ Serial/Batch, และการตรวจสอบคุณภาพ (QC) พร้อมเครื่องมือ Audit",
        detailedExplanation: `
            <strong>การจัดการที่ละเอียด (Granular Control):</strong><br/>
            • ไม่ใช่แค่รู้ว่ามีของกี่ชิ้น แต่รู้ว่า <strong>"ของชิ้นนั้นอยู่ที่ไหน"</strong> (Warehouse) และ <strong>"เป็นล็อตไหน"</strong> (Batch/Serial)<br/><br/>
            
            <strong>ความแม่นยำ (Accuracy):</strong><br/>
            • <strong>Stock Ledger:</strong> บันทึกทุกความเคลื่อนไหว เหมือน Statement ธนาคาร<br/>
            • <strong>Stock Reconciliation:</strong> ช่วยให้การตรวจนับสต๊อกสิ้นปีเป็นเรื่องง่ายขึ้นด้วยการ Import ไฟล์ CSV<br/>
            • <strong>Quality Inspection:</strong> ระบบ QC ในตัว มั่นใจได้ว่าของเสียจะไม่หลุดเข้าสต๊อก
        `,
        content: (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full overflow-y-auto pb-4">
            
            {/* Column 1: Structure & Tracking */}
            <div className="bg-orange-50 p-4 rounded-lg border-t-4 border-orange-500 space-y-3">
                <h3 className="font-bold text-orange-800 mb-2 flex items-center text-base md:text-lg">
                <Database className="mr-2" size={20}/> โครงสร้าง & การติดตาม
                </h3>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-orange-900 block text-sm">Warehouse</strong>
                <span className="text-xs text-gray-600">คลังสินค้า บันทึกการเคลื่อนย้ายเข้า-ออก ติดตาม stock แบบเรียลไทม์</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-orange-900 block text-sm">Item Group</strong>
                <span className="text-xs text-gray-600">จัดกลุ่มสินค้าตามหมวดหมู่ เพื่อจัดการและวิเคราะห์ stock</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-orange-900 block text-sm">Serial Number</strong>
                <span className="text-xs text-gray-600">เลขอนุกรมเฉพาะรายชิ้น ช่วยติดตามและรับประกันแม่นยำ</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-orange-900 block text-sm">Batch</strong>
                <span className="text-xs text-gray-600">หมายเลขล็อตสำหรับสินค้ากลุ่มเดียวกัน (ผลิตช่วงเดียวกัน)</span>
                </div>
            </div>

            {/* Column 2: Operations (Movement) */}
            <div className="bg-blue-50 p-4 rounded-lg border-t-4 border-blue-500 space-y-3">
                <h3 className="font-bold text-blue-800 mb-2 flex items-center text-base md:text-lg">
                <Truck className="mr-2" size={20}/> การเคลื่อนไหวสินค้า
                </h3>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-blue-900 block text-sm">Purchase Receipt</strong>
                <span className="text-xs text-gray-600">ใบรับสินค้าจากซัพพลายเออร์ ตรวจสอบและเพิ่ม stock เข้าคลังทันที</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-blue-900 block text-sm">Delivery Note</strong>
                <span className="text-xs text-gray-600">ใบส่งของพร้อมรายการ ลด stock อัตโนมัติเมื่อส่งตาม Sales Order</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-blue-900 block text-sm">Stock Entry</strong>
                <span className="text-xs text-gray-600">เอกสารย้ายสินค้าระหว่างคลัง หรือเบิก-รับวัสดุภายในบริษัท</span>
                </div>
            </div>

            {/* Column 3: Control & Audit */}
            <div className="bg-green-50 p-4 rounded-lg border-t-4 border-green-500 space-y-3">
                <h3 className="font-bold text-green-800 mb-2 flex items-center text-base md:text-lg">
                <ClipboardCheck className="mr-2" size={20}/> การควบคุม & ตรวจสอบ
                </h3>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-green-900 block text-sm">Stock Ledger Entry</strong>
                <span className="text-xs text-gray-600">ตารางบันทึกการเคลื่อนไหวทุกครั้ง อัปเดตทันทีเมื่อมีธุรกรรม</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-green-900 block text-sm">Stock Reconciliation</strong>
                <span className="text-xs text-gray-600">อัปเดตสต็อกหลายรายการผ่าน CSV สะดวกต่อการตรวจนับ/ปรับยอด</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-green-900 block text-sm">Quality Inspection</strong>
                <span className="text-xs text-gray-600">บันทึกตรวจสอบคุณภาพ (QC) เมื่อรับของหรือก่อนส่งลูกค้า</span>
                </div>
            </div>

            </div>
        )
    },

    // Slide 9: Module Manufacturing
    {
        title: "โมดูล: การผลิต (Manufacturing)",
        explanation: "เปลี่ยนโรงงานให้เป็นระบบ: คุมต้นทุนแม่นยำด้วย BOM, วางแผนผลิตอัตโนมัติ และติดตามงานผลิตได้ทุกขั้นตอน",
        detailedExplanation: `
            <strong>หัวใจของการผลิต (The Heart of Manufacturing):</strong><br/>
            • <strong>BOM (สูตรการผลิต):</strong> คือจุดเริ่มต้นที่สำคัญที่สุด เพราะกำหนดต้นทุนมาตรฐาน (Standard Cost) และวัตถุดิบที่ต้องใช้<br/><br/>
            
            <strong>การเชื่อมโยงอัตโนมัติ (Automation):</strong><br/>
            • ไม่ต้องมานั่งคำนวณมือว่าต้องผลิตเท่าไหร่ ระบบมี <strong>Production Planning Tool</strong> ช่วยดึงยอดจาก Sales Order มาสร้างใบสั่งผลิต (Work Order) และใบขอซื้อของ (Material Request) ให้ทันที<br/><br/>
            
            <strong>การติดตามหน้างาน (Shop Floor Control):</strong><br/>
            • รู้ต้นทุนจริงจาก <strong>Workstation</strong> (ค่าไฟ/ค่าแรง/ค่าเสื่อม) ที่เกิดขึ้นจริงในแต่ละขั้นตอน
        `,
        content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 h-full overflow-y-auto pb-4">
            {/* Left: Planning & Structure */}
            <div className="bg-pink-50 p-4 md:p-6 rounded-2xl border-l-8 border-pink-500 space-y-3 md:space-y-4">
                <h3 className="font-bold text-pink-800 text-base md:text-lg flex items-center">
                    <Settings className="mr-2"/> การวางแผน & โครงสร้าง
                </h3>
                <div className="bg-white p-3 md:p-4 rounded shadow-sm border border-pink-100">
                    <strong className="text-pink-700 block mb-1 text-sm md:text-base">Bill of Materials (BOM)</strong>
                    <span className="text-xs md:text-sm text-gray-600">บัญชีวัตถุดิบและขั้นตอนการผลิต กำหนดวัตถุดิบและปริมาณที่ใช้ วางแผนต้นทุนได้ครบถ้วน</span>
                </div>
                <div className="bg-white p-3 md:p-4 rounded shadow-sm border border-pink-100">
                    <strong className="text-pink-700 block mb-1 text-sm md:text-base">Production Planning Tool</strong>
                    <span className="text-xs md:text-sm text-gray-600">เครื่องมือช่วยวางแผนการผลิต สร้าง Work Order และใบขอซื้อวัตถุดิบตามยอดขายอัตโนมัติ</span>
                </div>
            </div>

            {/* Right: Execution */}
            <div className="bg-rose-50 p-4 md:p-6 rounded-2xl border-l-8 border-rose-500 space-y-3 md:space-y-4">
                <h3 className="font-bold text-rose-800 text-base md:text-lg flex items-center">
                    <Wrench className="mr-2"/> การปฏิบัติงาน (Execution)
                </h3>
                <div className="bg-white p-3 md:p-4 rounded shadow-sm border border-rose-100">
                    <strong className="text-rose-700 block mb-1 text-sm md:text-base">Work Order</strong>
                    <span className="text-xs md:text-sm text-gray-600">ใบสั่งผลิต กำหนดจำนวนที่ต้องผลิต เชื่อมโยงกับ BOM และ Workstation โดยตรง</span>
                </div>
                <div className="bg-white p-3 md:p-4 rounded shadow-sm border border-rose-100">
                    <strong className="text-rose-700 block mb-1 text-sm md:text-base">Workstation</strong>
                    <span className="text-xs md:text-sm text-gray-600">จุดหรือสถานีในสายการผลิต ใช้สำหรับบันทึกงานแต่ละขั้นและคำนวณต้นทุนตรงจากการใช้งานจริง</span>
                </div>
            </div>
            </div>
        )
    },

    // Slide 10: Module HR
    {
        title: "โมดูล: ทรัพยากรบุคคล (Human Resource)",
        explanation: "ดูแลคนแบบครบวงจร: เก็บประวัติพนักงาน, จัดการเวลาทำงาน (Attendance), คำนวณเงินเดือน (Payroll) และประเมินผลงาน (Appraisal)",
        detailedExplanation: `
            <strong>เชื่อมโยงทุกส่วนงานบุคคล:</strong><br/>
            ระบบ HR ของ ERPNext ไม่ได้แยกขาดจากส่วนอื่น แต่เชื่อมโยงกันหมด:<br/><br/>
            
            <strong>1. จากเวลาทำงานสู่เงินเดือน:</strong><br/>
            • ข้อมูล <strong>Attendance</strong> (ขาด/ลา/มาสาย) จะถูกดึงไปคำนวณใน <strong>Payroll Entry</strong> โดยอัตโนมัติ<br/>
            • ใช้ <strong>Salary Structure</strong> เป็นแม่แบบ เพื่อความแม่นยำและลดความผิดพลาด<br/><br/>
            
            <strong>2. การพัฒนาคน:</strong><br/>
            • ไม่ใช่แค่จ่ายเงินเดือน แต่มีระบบ <strong>Appraisal</strong> เพื่อประเมิน KPI และพัฒนาศักยภาพพนักงาน
        `,
        content: (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full overflow-y-auto pb-4">
            
            {/* Group 1: Personnel & Leave */}
            <div className="bg-indigo-50 p-4 rounded-lg border-t-4 border-indigo-500 space-y-3">
                <h3 className="font-bold text-indigo-800 mb-2 flex items-center text-base md:text-lg">
                <Users className="mr-2" size={20}/> บุคคล & การลา
                </h3>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-indigo-900 block text-sm">Employee</strong>
                <span className="text-xs text-gray-600">ข้อมูลพนักงานทั้งหมด (ปัจจุบัน/อดีต) เพื่อติดตามประวัติและการจัดการ</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-indigo-900 block text-sm">Leave Application</strong>
                <span className="text-xs text-gray-600">บันทึกขอลา/หยุดงาน รองรับการอนุมัติหรือปฏิเสธทันที</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-indigo-900 block text-sm">Leave Type</strong>
                <span className="text-xs text-gray-600">กำหนดประเภทการลา (ป่วย/กิจ/คลอด) ตามนโยบายองค์กร</span>
                </div>
            </div>

            {/* Group 2: Attendance & Payroll */}
            <div className="bg-blue-50 p-4 rounded-lg border-t-4 border-blue-500 space-y-3">
                <h3 className="font-bold text-blue-800 mb-2 flex items-center text-base md:text-lg">
                <FileText className="mr-2" size={20}/> เวลา & เงินเดือน
                </h3>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-blue-900 block text-sm">Attendance</strong>
                <span className="text-xs text-gray-600">บันทึกเข้า-ออกงาน ตรวจสอบ ขาด ลา สาย แบบเรียลไทม์</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-blue-900 block text-sm">Salary Structure</strong>
                <span className="text-xs text-gray-600">แม่แบบโครงสร้างเงินเดือน กำหนดรายได้/รายการหัก</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-blue-900 block text-sm">Payroll Entry</strong>
                <span className="text-xs text-gray-600">ทำเงินเดือนพนักงานหลายคนพร้อมกัน ลดเวลาทำงานบัญชี</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-blue-900 block text-sm">Salary Slip</strong>
                <span className="text-xs text-gray-600">ใบแสดงเงินเดือน รายรับ รายหัก และรายละเอียดค่าตอบแทน</span>
                </div>
            </div>

            {/* Group 3: Performance */}
            <div className="bg-purple-50 p-4 rounded-lg border-t-4 border-purple-500 space-y-3">
                <h3 className="font-bold text-purple-800 mb-2 flex items-center text-base md:text-lg">
                <TrendingUp className="mr-2" size={20}/> ประเมินผลงาน
                </h3>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-purple-900 block text-sm">Appraisal</strong>
                <span className="text-xs text-gray-600">บันทึกผลประเมินพนักงานตามช่วงเวลาและตัวชี้วัดที่กำหนด</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                <strong className="text-purple-900 block text-sm">Appraisal Template</strong>
                <span className="text-xs text-gray-600">แม่แบบประเมินผล กำหนดตัวชี้วัดและน้ำหนักตามตำแหน่งงาน</span>
                </div>
            </div>

            </div>
        )
    },

    // Slide 11: Module Website
    {
        title: "โมดูล: เว็บไซต์ (Website)",
        explanation: "เปลี่ยน ERP ให้เป็นหน้าบ้าน: สร้างเว็บไซต์บริษัท เขียนบทความ (Blog) และทำร้านค้าออนไลน์ได้ในระบบเดียว",
        detailedExplanation: `
            <strong>Single Platform Strategy:</strong><br/>
            จุดเด่นที่สุดคือ <strong>"ข้อมูลเป็นชุดเดียวกัน"</strong>:<br/>
            • สินค้าในสต๊อก = สินค้าบนหน้าเว็บ (ตัดสต๊อกทันทีเมื่อมีคนกดสั่ง)<br/>
            • ราคาปรับในระบบ = ราคาหน้าเว็บเปลี่ยนทันที<br/><br/>
            
            <strong>ฟีเจอร์หลัก:</strong><br/>
            • <strong>Web Page Builder:</strong> สร้างหน้า "เกี่ยวกับเรา" หรือ "ติดต่อเรา" ได้ง่ายๆ แบบ Drag & Drop<br/>
            • <strong>Blog:</strong> ทำ Content Marketing ดึงคนเข้าเว็บ เพื่อเพิ่มโอกาสขาย (SEO Friendly)
        `,
        content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 h-full items-center overflow-y-auto pb-4">
            <div className="space-y-4 md:space-y-6">
                <div className="bg-cyan-50 p-4 md:p-6 rounded-2xl border-l-8 border-cyan-500">
                    <h3 className="font-bold text-cyan-800 text-lg md:text-xl mb-2 md:mb-3 flex items-center">
                    <Globe className="mr-3" size={24}/> Web Page
                    </h3>
                    <p className="text-gray-700 text-xs md:text-sm">
                    หน้าเว็บไซต์แต่ละหน้าที่เราสร้างเองได้ (เช่น หน้าเกี่ยวกับเรา, รายการสินค้า, ติดต่อบริษัท) พร้อมใช้งานและจัดการเนื้อหาได้ตามต้องการ
                    </p>
                </div>
                
                <div className="bg-cyan-50 p-4 md:p-6 rounded-2xl border-l-8 border-cyan-500">
                    <h3 className="font-bold text-cyan-800 text-lg md:text-xl mb-2 md:mb-3 flex items-center">
                    <FileText className="mr-3" size={24}/> Blog Post
                    </h3>
                    <p className="text-gray-700 text-xs md:text-sm">
                    บทความหรือข่าวประชาสัมพันธ์ที่โพสต์ลงบนเว็บไซต์บริษัทผ่านระบบ ERPNext อัปเดตง่าย เพิ่มเนื้อหาได้ตลอดเวลา
                    </p>
                </div>
            </div>

            {/* Visual Representation (Mockup) */}
            <div className="bg-gray-100 p-6 rounded-xl border border-gray-300 flex flex-col items-center justify-center text-center h-auto md:h-full py-8 md:py-0">
                <Globe size={64} className="text-cyan-400 mb-4 md:w-20 md:h-20"/>
                <h4 className="text-lg md:text-xl font-bold text-gray-700 mb-2">Integrated Website</h4>
                <p className="text-xs md:text-sm text-gray-500 max-w-xs">
                ข้อมูลสินค้าและบทความบนหน้าเว็บ เชื่อมโยงกับฐานข้อมูล ERP โดยตรง ไม่ต้องอัปเดตซ้ำซ้อน
                </p>
            </div>
            </div>
        )
    },

    // Slide 12: Setup & Customization
    {
        title: "การตั้งค่าและปรับแต่ง (Setup & Customization)",
        explanation: "ยืดหยุ่นสูงสุด: ปรับแต่งระบบให้เข้ากับธุรกิจของเราได้เอง (Custom Field) โดยไม่ต้องเขียนโค้ด",
        detailedExplanation: `
            <strong>Why Customization Matters?</strong><br/>
            ธุรกิจแต่ละแห่งมีรายละเอียดไม่เหมือนกัน ERPNext จึงออกแบบมาให้:<br/>
            • <strong>Flexible:</strong> เพิ่มช่องกรอกข้อมูลที่จำเป็นสำหรับธุรกิจเราโดยเฉพาะ<br/>
            • <strong>Standardized:</strong> ตั้งค่ามาตรฐาน (Defaults) เพื่อลดความผิดพลาดของพนักงาน<br/>
            • <strong>Professional:</strong> ปรับแต่งเอกสาร (Print) ให้ดูดีและถูกต้องตามกฎหมาย
        `,
        content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 h-full overflow-y-auto pb-4">
            {/* Left Col */}
            <div className="space-y-3 md:space-y-4">
                {/* Custom Field - Purple */}
                <div className="bg-white p-4 md:p-5 rounded-xl shadow-md border-l-8 border-purple-500 hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-2">
                        <div className="bg-purple-100 p-2 rounded-full mr-3">
                        <PenTool size={20} className="text-purple-600" />
                        </div>
                        <strong className="text-purple-800 text-base md:text-lg">Custom Field</strong>
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 ml-1">
                        เพิ่มช่องข้อมูลใหม่ในฟอร์มต่างๆ ได้เอง คล่องตัวสูง ตอบโจทย์ข้อมูลเฉพาะของธุรกิจ
                    </p>
                </div>

                {/* Global Defaults - Blue */}
                <div className="bg-white p-4 md:p-5 rounded-xl shadow-md border-l-8 border-blue-500 hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-2">
                        <div className="bg-blue-100 p-2 rounded-full mr-3">
                        <Globe size={20} className="text-blue-600" />
                        </div>
                        <strong className="text-blue-800 text-base md:text-lg">Global Defaults</strong>
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 ml-1">
                        ตั้งค่ามาตรฐานครั้งเดียวใช้ได้ทั้งระบบ (เช่น สกุลเงินหลัก, ปีบัญชี) ลดการกรอกซ้ำซ้อน
                    </p>
                </div>

                {/* UOM - Teal */}
                <div className="bg-white p-4 md:p-5 rounded-xl shadow-md border-l-8 border-teal-500 hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-2">
                        <div className="bg-teal-100 p-2 rounded-full mr-3">
                        <Scale size={20} className="text-teal-600" />
                        </div>
                        <strong className="text-teal-800 text-base md:text-lg">Unit of Measure (UOM)</strong>
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 ml-1">
                        จัดการหน่วยวัดสินค้า (ชิ้น, กก., หีบ) ระบบช่วยคำนวณและแปลงหน่วยให้อัตโนมัติ
                    </p>
                </div>
            </div>

            {/* Right Col */}
            <div className="space-y-3 md:space-y-4">
                {/* Print Heading - Orange */}
                <div className="bg-white p-4 md:p-5 rounded-xl shadow-md border-l-8 border-orange-500 hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-2">
                        <div className="bg-orange-100 p-2 rounded-full mr-3">
                        <Printer size={20} className="text-orange-600" />
                        </div>
                        <strong className="text-orange-800 text-base md:text-lg">Print Heading</strong>
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 ml-1">
                        กำหนดหัวเอกสารได้อิสระ (ใบเสนอราคา, ใบแจ้งหนี้) จัดรูปแบบให้ดูดีเป็นมืออาชีพ
                    </p>
                </div>

                {/* Terms - Rose */}
                <div className="bg-white p-4 md:p-5 rounded-xl shadow-md border-l-8 border-rose-500 hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-2">
                        <div className="bg-rose-100 p-2 rounded-full mr-3">
                        <FileText size={20} className="text-rose-600" />
                        </div>
                        <strong className="text-rose-800 text-base md:text-lg">Terms & Conditions</strong>
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 ml-1">
                        ระบุเงื่อนไขสัญญาท้ายเอกสารได้อัตโนมัติ ช่วยลดข้อผิดพลาดและขยายความรับผิดชอบ
                    </p>
                </div>

                {/* Summary Box */}
                <div className="bg-gradient-to-r from-gray-100 to-gray-50 p-4 md:p-5 rounded-xl border border-gray-200 text-center flex flex-col justify-center items-center h-auto min-h-[80px] md:min-h-[100px]">
                    <Settings size={32} className="text-gray-400 mb-2"/>
                    <span className="text-gray-500 text-xs md:text-sm font-medium">"ปรับแต่งได้ โดยไม่ต้องแก้โค้ด"</span>
                </div>
            </div>
            </div>
        )
    },

    // Slide 13: Project Champion
    {
        title: "กุญแจความสำเร็จ: Project Champion",
        explanation: "Technology เป็นแค่เครื่องมือ แต่ 'คน' คือปัจจัยความสำเร็จ: Project Champion คือผู้นำที่ขับเคลื่อนการเปลี่ยนแปลงในองค์กร",
        detailedExplanation: `
            <strong>ทำไมต้องมี Project Champion?</strong><br/>
            การขึ้นระบบ ERP คือการ "เปลี่ยนวิธีการทำงาน" (Change Management) ไม่ใช่แค่เปลี่ยนซอฟต์แวร์<br/><br/>
            
            <strong>บทบาทสำคัญ:</strong><br/>
            • <strong>Decision Maker:</strong> ตัดสินใจหน้างานทันทีเมื่อมีปัญหา (ไม่รอประชุมยาว)<br/>
            • <strong>Mediator:</strong> เป็นคนกลางเชื่อมระหว่าง User กับ Vendor และระหว่างแผนกต่างๆ<br/>
            • <strong>Motivator:</strong> สร้างบรรยากาศเชิงบวก และลดแรงต้านจากพนักงานที่คุ้นชินระบบเก่า<br/><br/>
            
            <strong>ผลลัพธ์:</strong> องค์กรที่มี Project Champion ที่เข้มแข็ง จะเปลี่ยนผ่านสู่ระบบใหม่ได้ราบรื่นกว่า ลดความผิดพลาด และคืนทุน (ROI) เร็วกว่า
        `,
        content: (
            <div className="space-y-4 md:space-y-6 h-full overflow-y-auto pb-4">
            {/* Intro Quote */}
            <div className="bg-yellow-50 p-4 md:p-6 rounded-xl border-l-8 border-yellow-400 text-center shadow-sm shrink-0">
                <p className="text-sm md:text-lg text-gray-800 italic">
                "ตำแหน่งนี้คือ <strong>หัวใจความสำเร็จ</strong> ในการเปลี่ยนผ่าน... ทั้งการสื่อสาร ฝึกอบรม จัดสรรทรัพยากร และสร้างแรงจูงใจให้ทุกฝ่ายมีส่วนร่วม"
                </p>
            </div>

            {/* Grid of Roles */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {[
                {t: "นำองค์กร", d: "กำหนดทิศทางและวางเป้าหมายชัดเจน", i: <Zap size={24} className="text-yellow-600"/>},
                {t: "ประสานงานทุกฝ่าย", d: "เชื่อมแผนกต่างๆ ให้ร่วมมือกัน", i: <Users size={24} className="text-blue-600"/>},
                {t: "แก้ไขปัญหา", d: "ตัดสินใจเร็ว แก้สถานการณ์แบบมืออาชีพ", i: <Wrench size={24} className="text-red-600"/>},
                {t: "จัดการทรัพยากร", d: "แบ่งงาน คน และงบประมาณเหมาะสม", i: <Briefcase size={24} className="text-green-600"/>},
                {t: "บริหารการเปลี่ยนแปลง", d: "สร้างความเข้าใจ ลดแรงต้านทีมงาน", i: <Settings size={24} className="text-purple-600"/>},
                {t: "ติดตามผล", d: "รายงานความคืบหน้าและผลกระทบ", i: <ClipboardCheck size={24} className="text-indigo-600"/>},
                // รายการสุดท้ายให้เต็มความกว้างในมือถือ หรืออยู่ตรงกลาง
                {t: "ต่อยอดต่อเนื่อง", d: "พัฒนาและปรับปรุงระบบไม่หยุดนิ่ง", i: <TrendingUp size={24} className="text-orange-600"/>}
                ].map((item, idx) => (
                <div key={idx} className={`bg-white p-3 md:p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition ${idx === 6 ? 'col-span-2 md:col-span-1 md:w-full mx-auto' : ''}`}>
                    <div className="mb-2 bg-gray-50 p-2 rounded-full">{item.i}</div>
                    <h4 className="font-bold text-gray-800 mb-1 text-sm md:text-base">{item.t}</h4>
                    <p className="text-xs text-gray-600">{item.d}</p>
                </div>
                ))}
            </div>
            
            {/* Conclusion text */}
            <div className="text-center text-xs md:text-sm text-gray-500 mt-2">
                องค์กรที่มี Project Champion จะเปลี่ยนผ่านสู่ ERPNext อย่างราบรื่นและมีประสิทธิภาพ
            </div>
            </div>
        )
    },

    // Slide 14: Implementation Journey
    {
        title: "เส้นทางสู่ความสำเร็จ (Implementation Journey)",
        explanation: "การเปลี่ยนผ่านที่ราบรื่นต้องมีแผนที่ชัดเจน: เริ่มจาก 6 ขั้นตอนมาตรฐาน และความเข้าใจที่ถูกต้องระหว่างช่วง 'ทดสอบ' กับ 'ใช้งานจริง'",
        detailedExplanation: `
            <strong>ทำไมต้องมี Partner? (Why Implementation Partner?):</strong><br/>
            การนำ ERP มาใช้มีความซับซ้อน Partner ช่วยเราได้ในเรื่อง:<br/>
            • <strong>ลดความเสี่ยง:</strong> ระบุและแก้ปัญหาได้ก่อนที่จะบานปลาย<br/>
            • <strong>Professional PM:</strong> คุม Timeline ไม่ให้โปรเจกต์ลากยาว<br/>
            • <strong>Change Management:</strong> ช่วยอบรมและละลายพฤติกรรมพนักงานให้รับระบบใหม่ [6]<br/><br/>
            
            <strong>ข้อควรระวัง (Critical Step):</strong><br/>
            ก่อนขึ้นระบบจริง (Go-Live) ต้องมีการ <strong>"ล้างข้อมูลทดลอง"</strong> และนำเข้า <strong>"ยอดยกมา (Opening Balance)"</strong> ที่ถูกต้องทางบัญชีเสมอ
        `,
        content: (
            <div className="h-full overflow-y-auto pb-4 space-y-4 md:space-y-6">
            
            {/* Section 1: 6 Steps Roadmap */}
            <div>
                <h3 className="font-bold text-gray-800 text-base md:text-lg mb-2 md:mb-3 flex items-center">
                <Layers className="mr-2"/> 6 ขั้นตอนสำคัญในการนำระบบเข้าองค์กร
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3">
                {[
                    {s: "1", t: "Needs Assessment", d: "ประเมินปัญหา หาคอขวด (Bottleneck) และเป้าหมาย"},
                    {s: "2", t: "Customization", d: "ออกแบบ Workflow/UI ให้ตรงการทำงานจริง"},
                    {s: "3", t: "Data Migration", d: "ย้ายข้อมูล เชื่อมต่อระบบอื่น และทดสอบความถูกต้อง"},
                    {s: "4", t: "Change Mgmt", d: "อบรมพนักงาน บริหารการเปลี่ยนแปลง ลดแรงต้าน"},
                    {s: "5", t: "Testing (QA)", d: "ทดสอบระบบให้มั่นใจก่อนกระจายทั่วองค์กร"},
                    {s: "6", t: "Go-Live & Support", d: "เปิดใช้งานจริง พร้อมทีมช่วยแก้ปัญหาติดตามผล"}
                ].map((item, idx) => (
                    <div key={idx} className="bg-white p-3 rounded shadow-sm border-l-4 border-blue-500 flex items-start">
                        <div className="bg-blue-100 text-blue-800 w-6 h-6 rounded-full flex items-center justify-center font-bold mr-2 shrink-0 text-xs">
                        {item.s}
                        </div>
                        <div>
                        <strong className="block text-gray-800 text-sm">{item.t}</strong>
                        <p className="text-xs text-gray-600 leading-tight">{item.d}</p>
                        </div>
                    </div>
                ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {/* Section 2: Role of Partner */}
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                    <h3 className="font-bold text-indigo-800 mb-2 md:mb-3 flex items-center text-base md:text-lg">
                    <Users className="mr-2" size={20}/> บทบาทของ Implementation Partner
                    </h3>
                    <ul className="space-y-2 text-xs md:text-sm text-gray-700">
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-indigo-600"/> <span><strong>ลดความเสี่ยง:</strong> ระบุและแก้ไขปัญหาตั้งแต่เนิ่นๆ</span></li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-indigo-600"/> <span><strong>บริหารโครงการ:</strong> กำหนด Timeline ชัดเจน ลดความล่าช้า</span></li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-indigo-600"/> <span><strong>ความเชี่ยวชาญ:</strong> ปรับแต่ง (Customize) ระบบให้เหมาะสม</span></li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-indigo-600"/> <span><strong>สนับสนุนต่อเนื่อง:</strong> ดูแลหลัง Go-Live อัปเดตและแก้ปัญหา</span></li>
                    </ul>
                </div>

                {/* Section 3: Phases (Test vs Live) */}
                <div className="space-y-3">
                    <div className="bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-400">
                    <strong className="text-yellow-800 block text-sm mb-1">🧪 Test Phase (ทดลอง)</strong>
                    <ul className="text-xs text-gray-700 list-disc pl-4 space-y-1">
                        <li>สร้างบัญชีทดลองฟรี และอ่านคู่มือ</li>
                        <li>ลองสร้างข้อมูลสมมติ (ลูกค้า/สินค้า) และทดสอบ Flow ซื้อ-ขาย-ผลิต</li>
                        <li>สร้าง Custom Field/Form ตามต้องการ</li>
                    </ul>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg border-l-4 border-green-500">
                    <strong className="text-green-800 block text-sm mb-1">🚀 Live Phase (ใช้งานจริง)</strong>
                    <ul className="text-xs text-gray-700 list-disc pl-4 space-y-1">
                        <li>ลบข้อมูลทดลอง หรือเริ่มระบบใหม่ (Clean Start)</li>
                        <li>นำเข้าข้อมูลจริง (Master Data) และยอดบัญชีเปิด</li>
                        <li>มีทีม Support พร้อมช่วยเหลือทันที</li>
                    </ul>
                    </div>
                </div>
            </div>

            </div>
        )
    },

    // Slide 15: Pros (Advantages)
    {
        title: "สรุปข้อดีของ ERPNext (Key Advantages)",
        explanation: "ทำไมต้องเลือก? : คุ้มค่าที่สุด (Cost), ยืดหยุ่นที่สุด (Customizable), และครบครันที่สุด (All-in-One) พร้อมรองรับการเติบโต",
        detailedExplanation: `
            <strong>1. ด้านต้นทุน (Cost):</strong><br/>
            • <strong>Open Source:</strong> ไม่มีค่า License แอบแฝง<br/>
            • <strong>Affordable:</strong> เริ่มต้นเพียง $4/user/เดือน สำหรับ Cloud หรือติดตั้งเองเพื่อลดต้นทุนระยะยาว<br/><br/>
            
            <strong>2. ด้านการใช้งาน (Usability):</strong><br/>
            • <strong>All-in-One:</strong> ครบทุกโมดูลในแพลตฟอร์มเดียว<br/>
            • <strong>Customizable:</strong> ปรับแต่ง Workflow/Report ได้เองด้วย Low-code<br/>
            • <strong>Real-time:</strong> ผู้บริหารตัดสินใจได้ทันทีจากข้อมูลล่าสุด<br/><br/>
            
            <strong>3. ด้านอุตสาหกรรม (Industry):</strong><br/>
            • เครื่องมือผลิตแข็งแกร่ง (BOM/Planning)<br/>
            • รองรับหลากหลายธุรกิจ (Healthcare, Education, Services)]
        `,
        content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full overflow-y-auto pb-4">
            
            {/* Group 1: Cost & Access (Green) */}
            <div className="bg-green-50 p-4 rounded-xl border-t-4 border-green-500 space-y-2">
                <h3 className="font-bold text-green-800 flex items-center text-base md:text-lg">
                    <Zap className="mr-2" size={20}/> ต้นทุนและการเข้าถึง
                </h3>
                <ul className="text-xs md:text-sm text-gray-700 space-y-2">
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-green-600"/> 
                    <span><strong>Open Source:</strong> ฟรี License ปรับแต่งได้อิสระ</span>
                    </li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-green-600"/> 
                    <span><strong>ประหยัด:</strong> Cloud เริ่มต้น $4/user หรือ On-premise</span>
                    </li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-green-600"/> 
                    <span><strong>Cloud-Based:</strong> ทำงานได้ทุกที่ที่มีอินเทอร์เน็ต</span>
                    </li>
                </ul>
            </div>

            {/* Group 2: Features (Blue) */}
            <div className="bg-blue-50 p-4 rounded-xl border-t-4 border-blue-500 space-y-2">
                <h3 className="font-bold text-blue-800 flex items-center text-base md:text-lg">
                    <Layers className="mr-2" size={20}/> คุณสมบัติการใช้งาน
                </h3>
                <ul className="text-xs md:text-sm text-gray-700 space-y-2">
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-blue-600"/> 
                    <span><strong>All-in-One:</strong> บัญชี/HR/ผลิต/CRM ในที่เดียว</span>
                    </li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-blue-600"/> 
                    <span><strong>Customizable:</strong> ปรับแก้แบบ Low-code (Frappe)</span>
                    </li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-blue-600"/> 
                    <span><strong>Real-Time:</strong> Dashboard วิเคราะห์ผลทันที</span>
                    </li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-blue-600"/> 
                    <span><strong>Easy Interface:</strong> ใช้งานง่ายแม้ไม่เก่งเทคนิค</span>
                    </li>
                </ul>
            </div>

            {/* Group 3: Industry & Growth (Orange) */}
            <div className="bg-orange-50 p-4 rounded-xl border-t-4 border-orange-500 space-y-2">
                <h3 className="font-bold text-orange-800 flex items-center text-base md:text-lg">
                    <Briefcase className="mr-2" size={20}/> อุตสาหกรรม & การเติบโต
                </h3>
                <ul className="text-xs md:text-sm text-gray-700 space-y-2">
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-orange-600"/> 
                    <span><strong>Manufacturing:</strong> เครื่องมือผลิตครบ (BOM/QC)</span>
                    </li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-orange-600"/> 
                    <span><strong>Multi-Industry:</strong> รองรับ Healthcare, Education, Services</span>
                    </li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-orange-600"/> 
                    <span><strong>Scalability:</strong> โตได้ไม่จำกัด (SME -&gt; Enterprise)</span>
                    </li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-orange-600"/> 
                    <span><strong>E-commerce:</strong> มี Website Builder ในตัว</span>
                    </li>
                </ul>
            </div>

            {/* Group 4: Ecosystem (Purple) */}
            <div className="bg-purple-50 p-4 rounded-xl border-t-4 border-purple-500 space-y-2">
                <h3 className="font-bold text-purple-800 flex items-center text-base md:text-lg">
                    <Globe className="mr-2" size={20}/> Ecosystem & Global
                </h3>
                <ul className="text-xs md:text-sm text-gray-700 space-y-2">
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-purple-600"/> 
                    <span><strong>Community:</strong> นักพัฒนาทั่วโลกช่วย Support</span>
                    </li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-purple-600"/> 
                    <span><strong>Global Ready:</strong> รองรับหลายภาษา/หลายสกุลเงิน</span>
                    </li>
                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-purple-600"/> 
                    <span><strong>Efficiency:</strong> Automate งานซ้ำซ้อน เพิ่มกำไร</span>
                    </li>
                </ul>
            </div>

            </div>
        )
    },

    // Slide 16: Cons (Disadvantages)
    {
        title: "ข้อจำกัดและสิ่งที่ควรพิจารณา (Challenges & Limitations)",
        explanation: "การนำเสนอที่โปร่งใส (Transparency): ชี้แจงข้อจำกัดด้าน Technical, Integration และการ Support เพื่อให้องค์กรเตรียมพร้อม",
        detailedExplanation: `
            <strong>การบริหารความเสี่ยง (Risk Management):</strong><br/>
            ทุกระบบมีข้อจำกัด แต่เราสามารถจัดการได้:<br/><br/>
            
            <strong>1. ด้านเทคนิค (Technical):</strong><br/>
            • หากไม่มีทีม IT -> แนะนำให้ใช้ <strong>Cloud Hosting</strong> แทนการติดตั้งเอง<br/>
            • หากกังวลเรื่อง Hardware (เช่น เครื่องพิมพ์ใบเสร็จ) -> ต้องเตรียมงบสำหรับทำ Integration<br/><br/>
            
            <strong>2. ด้านคน (People):</strong><br/>
            • <strong>Learning Curve:</strong> ช่วงแรกพนักงานอาจบ่นว่ายาก -> ต้องเน้นการอบรม (Training) อย่างหนัก<br/>
            • <strong>Trust:</strong> แผนกบัญชีอาจไม่เชื่อมั่น Open Source -> ต้องใช้ Audit Trail และ Report มาพิสูจน์ความถูกต้อง
        `,
        content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full overflow-y-auto pb-4">
            
            {/* Group 1: Technical & Performance (Red) */}
            <div className="bg-red-50 p-4 rounded-xl border-t-4 border-red-500 space-y-2">
                <h3 className="font-bold text-red-800 flex items-center text-base md:text-lg">
                    <Server className="mr-2" size={20}/> ด้านเทคนิค & ประสิทธิภาพ
                </h3>
                <ul className="text-xs md:text-sm text-gray-700 space-y-2">
                    <li className="flex items-start"><AlertTriangle size={16} className="mr-2 mt-1 text-red-600 shrink-0"/> 
                    <span><strong>ต้องมีความรู้ IT:</strong> หากติดตั้งเอง (Self-host) จำเป็นต้องมีทีมดูแล</span>
                    </li>
                    <li className="flex items-start"><AlertTriangle size={16} className="mr-2 mt-1 text-red-600 shrink-0"/> 
                    <span><strong>การอัปเกรดเวอร์ชัน:</strong> โครงสร้างฐานข้อมูลอาจเปลี่ยน ต้องใช้ Script ย้ายข้อมูลที่ซับซ้อน</span>
                    </li>
                    <li className="flex items-start"><AlertTriangle size={16} className="mr-2 mt-1 text-red-600 shrink-0"/> 
                    <span><strong>Big Data Performance:</strong> อาจพบปัญหาหน่วงหากมีข้อมูลธุรกรรมมหาศาล</span>
                    </li>
                    <li className="flex items-start"><AlertTriangle size={16} className="mr-2 mt-1 text-red-600 shrink-0"/> 
                    <span><strong>Scalability:</strong> บางองค์กรพบข้อจำกัดในการขยายระบบเมื่อบริษัทโตขึ้นมาก</span>
                    </li>
                </ul>
            </div>

            {/* Group 2: Integration & Ecosystem (Orange) */}
            <div className="bg-orange-50 p-4 rounded-xl border-t-4 border-orange-500 space-y-2">
                <h3 className="font-bold text-orange-800 flex items-center text-base md:text-lg">
                    <Layers className="mr-2" size={20}/> การเชื่อมต่อ & ระบบนิเวศ
                </h3>
                <ul className="text-xs md:text-sm text-gray-700 space-y-2">
                    <li className="flex items-start"><X size={16} className="mr-2 mt-1 text-orange-600 shrink-0"/> 
                    <span><strong>Integration จำกัด:</strong> เชื่อมต่อระบบภายนอกได้น้อยกว่าคู่แข่งรายใหญ่</span>
                    </li>
                    <li className="flex items-start"><X size={16} className="mr-2 mt-1 text-orange-600 shrink-0"/> 
                    <span><strong>Hardware Connection:</strong> ระบบเว็บเชื่อมต่ออุปกรณ์ (เช่น เครื่องพิมพ์) ยาก ต้องทำ Custom</span>
                    </li>
                    <li className="flex items-start"><X size={16} className="mr-2 mt-1 text-orange-600 shrink-0"/> 
                    <span><strong>Industry Depth:</strong> อุตสาหกรรมเฉพาะทางอาจต้องปรับแต่งเพิ่ม (Customize) เอง</span>
                    </li>
                </ul>
            </div>

            {/* Group 3: Usage & Support (Gray/Yellow) */}
            <div className="bg-yellow-50 p-4 rounded-xl border-t-4 border-yellow-500 space-y-2 col-span-1 md:col-span-2">
                <h3 className="font-bold text-yellow-800 flex items-center text-base md:text-lg">
                    <Users className="mr-2" size={20}/> การใช้งาน & การสนับสนุน
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
                    <ul className="text-xs md:text-sm text-gray-700 space-y-2">
                        <li className="flex items-start"><AlertTriangle size={16} className="mr-2 mt-1 text-yellow-600 shrink-0"/> 
                        <span><strong>Learning Curve:</strong> ช่วงแรกเรียนรู้ยาก ต้องใช้เวลาปรับตัวสูง</span>
                        </li>
                        <li className="flex items-start"><AlertTriangle size={16} className="mr-2 mt-1 text-yellow-600 shrink-0"/> 
                        <span><strong>Customer Support:</strong> Live Chat ไม่ได้มีตลอดเวลา อาจล่าช้าเมื่อเร่งด่วน</span>
                        </li>
                    </ul>
                    <ul className="text-xs md:text-sm text-gray-700 space-y-2">
                        <li className="flex items-start"><AlertTriangle size={16} className="mr-2 mt-1 text-yellow-600 shrink-0"/> 
                        <span><strong>Data Accuracy:</strong> ระบบพึ่งพาความถูกต้องของการคีย์ข้อมูลจากผู้ใช้สูง</span>
                        </li>
                        <li className="flex items-start"><AlertTriangle size={16} className="mr-2 mt-1 text-yellow-600 shrink-0"/> 
                        <span><strong>Internal Buy-in:</strong> โน้มน้าวแผนกบัญชี/HR ให้เชื่อถือ Open Source ได้ยาก</span>
                        </li>
                    </ul>
                </div>
            </div>

            </div>
        )
    },

    // Slide 17: Verdict (Conclusion)
    {
        title: "บทสรุปการตัดสินใจ (Executive Verdict)",
        explanation: "การประเมินครั้งสุดท้าย: ชั่งน้ำหนักระหว่าง 'ความคุ้มค่า' กับ 'ความพยายาม' ที่ต้องใส่ลงไป",
        detailedExplanation: `
            <strong>คำแนะนำสำหรับผู้บริหาร:</strong><br/>
            • <strong>ERPNext "คุ้มค่าที่สุด"</strong> สำหรับองค์กรที่เปิดกว้างเรื่องเทคโนโลยี หรือมีทีม IT ที่พร้อมเรียนรู้<br/>
            • <strong>ข้อควรระวัง:</strong> อย่ามองแค่ว่า "ฟรี" (Software Cost) แต่ให้มอง "Total Cost of Ownership" (รวมค่าคน, ค่าดูแล server, ค่าเสียเวลาเรียนรู้)<br/><br/>
            
            <strong>ทางออก:</strong> หากกังวลเรื่อง Technical ให้ตัดปัญหานี้ด้วยการใช้ <strong>Managed Hosting (Cloud)</strong> หรือจ้าง <strong>Partner</strong> มืออาชีพ
        `,
        content: (
            // แก้ไข: เปลี่ยน justify-center -> justify-start md:justify-center
            // เพิ่ม pt-4 md:pt-0 เพื่อเว้นขอบบนในมือถือ
            <div className="h-full flex flex-col justify-start md:justify-center space-y-4 md:space-y-6 overflow-y-auto pb-4 pt-4 md:pt-0">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 shrink-0">
                {/* The Good */}
                <div className="bg-green-50 p-4 md:p-6 rounded-xl border-t-4 border-green-500">
                    <h3 className="font-bold text-green-800 text-lg md:text-xl mb-2 md:mb-4 flex items-center">
                    <Check className="mr-2"/> จุดแข็ง (Strengths)
                    </h3>
                    <ul className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-700">
                    <li>• <strong>High Value:</strong> ฟีเจอร์ครบครันเทียบเท่า Enterprise ERP</li>
                    <li>• <strong>Low Cost:</strong> ประหยัดงบประมาณมหาศาล (No License Fee)</li>
                    <li>• <strong>Freedom:</strong> ไม่ถูกผูกขาด ปรับแต่งได้ตามใจ</li>
                    </ul>
                </div>

                {/* The Trade-off */}
                <div className="bg-orange-50 p-4 md:p-6 rounded-xl border-t-4 border-orange-500">
                    <h3 className="font-bold text-orange-800 text-lg md:text-xl mb-2 md:mb-4 flex items-center">
                    <AlertTriangle className="mr-2"/> ข้อจำกัดที่ต้องแลก (Trade-offs)
                    </h3>
                    <ul className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-700">
                    <li>• <strong>Technical Skill:</strong> ต้องการทีม IT ที่เข้าใจระบบ</li>
                    <li>• <strong>Maintenance:</strong> การอัพเกรดอาจซับซ้อนถ้าปรับแต่งเยอะ</li>
                    <li>• <strong>Integration:</strong> เชื่อมต่อระบบอื่นยากกว่าเจ้าตลาด</li>
                    </ul>
                </div>
            </div>

            {/* The Verdict Text */}
            <div className="bg-white p-4 md:p-8 rounded-xl shadow-lg border-l-8 border-blue-600 shrink-0">
                <h4 className="font-bold text-gray-800 text-base md:text-lg mb-1 md:mb-2 uppercase tracking-wide">
                สรุปผล (Conclusion)
                </h4>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-medium">
                "สรุปแล้ว แม้ ERPNext จะเป็น ERP ที่มีคุณค่าและราคาไม่แพง แต่ก็มีข้อจำกัดที่ควรพิจารณา 
                โดยเฉพาะเรื่องความต้องการความรู้ทางเทคนิค การอัพเกรด และความยืดหยุ่นในการเชื่อมต่อกับระบบอื่น"
                </p>
            </div>

            </div>
        )
    },

    // Slide 18: Success Stories (Case Studies)
    {
        title: "ความสำเร็จที่จับต้องได้ (Success Stories)",
        explanation: "กรณีศึกษาจริงในไทย: Lamphun Plastpack (โรงงานพลาสติก) และ หจก.ง่วนเม้งฮะ (โรงงานผลิตสมุดเก่าแก่กว่า 70 ปี)",
        detailedExplanation: `
            <strong>ทำไมต้อง 2 รายนี้?</strong><br/>
            • <strong>Lamphun Plastpack:</strong> ตัวแทนของโรงงานสมัยใหม่ ที่ต้องการระบบ Digital เข้ามาคุมการผลิต<br/>
            • <strong>Ngoy Menghua (MH):</strong> ตัวแทนของธุรกิจครอบครัว (Family Business) รุ่นที่ 3 ที่ตัดสินใจเปลี่ยนระบบเก่า มาใช้ ERPNext เพื่อปรับตัวสู่ยุคดิจิทัล<br/><br/>
            
            <strong>Storytelling:</strong> "แม้แต่ธุรกิจโรงพิมพ์ระดับตำนานที่อยู่มา 70 ปี ยังเลือกไว้ใจ ERPNext ในการบริหารจัดการโรงงานและบัญชี"
        `,
        content: (
            // แก้ไข: เปลี่ยน justify-center -> justify-start md:justify-center
            // เพิ่ม pt-2 md:pt-0 เพื่อเว้นขอบบนในมือถือ
            <div className="h-full flex flex-col justify-start md:justify-center space-y-4 md:space-y-6 overflow-y-auto pb-4 pt-2 md:pt-0">
            
            <div className="text-center mb-2 md:mb-4 shrink-0">
                <h3 className="text-lg md:text-2xl font-bold text-gray-800">
                ธุรกิจไทยที่ไว้วางใจ ERPNext
                </h3>
                <p className="text-xs md:text-base text-gray-600 mt-1 md:mt-2">
                พิสูจน์แล้วว่าใช้งานได้จริง
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 shrink-0">
                {/* Case 1: Lamphun Plastpack */}
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-lg border-t-8 border-blue-600 hover:shadow-2xl transition transform hover:-translate-y-1">
                    <div className="flex items-center mb-2 md:mb-4">
                    <div className="bg-blue-100 p-2 md:p-3 rounded-full mr-3 md:mr-4 shrink-0">
                        <Package className="text-blue-700" size={24}/>
                    </div>
                    <div>
                        <h4 className="font-bold text-base md:text-xl text-gray-800">บริษัท ลำพูนพลาสแพค จำกัด<br />LUMPHUN PLASPACK</h4>
                        <span className="text-xs md:text-sm text-blue-600 font-semibold uppercase tracking-wider">Plastic Manufacturing</span>
                    </div>
                    </div>
                    <p className="text-gray-600 text-xs md:text-sm mb-2 md:mb-4 leading-relaxed">
                    ผู้เชี่ยวชาญด้านบรรจุภัณฑ์พลาสติก พลิกโฉมโรงงานสู่ระบบดิจิทัล เพื่อการควบคุมที่แม่นยำ
                    </p>
                    <div className="space-y-1 md:space-y-2">
                    <div className="flex items-center text-xs md:text-sm text-gray-700">
                        <Check className="text-green-500 mr-2 shrink-0" size={16}/>
                        <span>ลดความผิดพลาดในสายการผลิต</span>
                    </div>
                    <div className="flex items-center text-xs md:text-sm text-gray-700">
                        <Check className="text-green-500 mr-2 shrink-0" size={16}/>
                        <span>ติดตามสต๊อกวัตถุดิบ Real-time</span>
                    </div>
                    </div>
                </div>

                {/* Case 2: Ngoy Menghua */}
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-lg border-t-8 border-orange-500 hover:shadow-2xl transition transform hover:-translate-y-1">
                    <div className="flex items-center mb-2 md:mb-4">
                    <div className="bg-orange-100 p-2 md:p-3 rounded-full mr-3 md:mr-4 shrink-0">
                        <FileText className="text-orange-700" size={24}/>
                    </div>
                    <div>
                        <h4 className="font-bold text-base md:text-xl text-gray-800">หจก. โรงทำสมุดเม้งฮั้ว<br />Ngoy Menghua (MH)</h4>
                        <span className="text-xs md:text-sm text-orange-600 font-semibold uppercase tracking-wider">Printing & Notebooks</span>
                    </div>
                    </div>
                    <p className="text-gray-600 text-xs md:text-sm mb-2 md:mb-4 leading-relaxed">
                    โรงงานสมุดและโรงพิมพ์ชั้นนำ (อายุกว่า 70 ปี) ปรับตัวสู่ยุคดิจิทัลด้วย ERPNext ในการบริหารธุรกิจรุ่นที่ 3
                    </p>
                    <div className="space-y-1 md:space-y-2">
                    <div className="flex items-center text-xs md:text-sm text-gray-700">
                        <Check className="text-green-500 mr-2 shrink-0" size={16}/>
                        <span>Modernize ธุรกิจสู่ระบบ Cloud</span>
                    </div>
                    <div className="flex items-center text-xs md:text-sm text-gray-700">
                        <Check className="text-green-500 mr-2 shrink-0" size={16}/>
                        <span>จัดการ Order ทั่วประเทศอย่างเป็นระบบ</span>
                    </div>
                    </div>
                </div>
            </div>

            <div className="text-center mt-2 md:mt-4 shrink-0 pb-4">
                <a href="https://frappe.io/stories" target="_blank" rel="noreferrer" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition text-xs md:text-base">
                    อ่านเรื่องราวความสำเร็จเพิ่มเติม <ChevronRight size={16} className="ml-1"/>
                </a>
            </div>

            </div>
        )
    },

    // Slide 19: Professional Partners (Ecosoft & CRK)
    {
        title: "ทางเลือกผู้ช่วยมืออาชีพ (Professional Partners)",
        explanation: "ไม่ต้องสู้ลำพัง: ในไทยมีผู้เชี่ยวชาญพร้อมดูแล ทั้ง Ecosoft และ CRK Solution เลือก Partner ที่ใช่สำหรับเรา",
        detailedExplanation: `
            <strong>ทำไมต้องใช้ Partner?</strong><br/>
            การจ้างมืออาชีพช่วยลดเวลาการเรียนรู้ (Learning Curve) และรับประกันความสำเร็จของโครงการ<br/><br/>
            
            <strong>ตัวเลือกในไทย:</strong><br/>
            • <strong>Ecosoft:</strong> โดดเด่นเรื่องระบบบัญชีไทย (Thai Localization) และประสบการณ์ยาวนาน<br/> ดำเนินการโดย<strong>คุณ กิตติ อุปริพุทธิพงศ์</strong> ผู้พัฒนา Module ภาษีไทยใน ERPNext<br/>
            • <strong>CRK Solution:</strong> ผู้ให้บริการวางระบบ (Implementation) และให้คำปรึกษาธุรกิจ<br/><br/>
            
            <strong>คำแนะนำ:</strong> ควรติดต่อทั้ง 2 เจ้าเพื่อเปรียบเทียบ Proposal และเคมีในการทำงาน
        `,
        content: (
            <div className="h-full flex flex-col justify-start md:justify-center space-y-4 md:space-y-6 overflow-y-auto pb-4 pt-2 md:pt-0">
            
            {/* Header */}
            <div className="text-center bg-blue-50 p-3 md:p-5 rounded-xl border border-blue-100 shrink-0">
                <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-1">
                "ต้องการทีมงานมืออาชีพดูแล?"
                </h3>
                <p className="text-sm md:text-base text-blue-700 font-medium">
                เลือกผู้เชี่ยวชาญในไทยที่มีประสบการณ์จริง เพื่อความมั่นใจสูงสุด
                </p>
            </div>

            {/* Partners Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 shrink-0">
                
                {/* Partner 1: Ecosoft */}
                <div className="bg-white p-5 rounded-xl shadow-lg border-t-4 border-green-500 flex flex-col h-full hover:shadow-xl transition">
                    <div className="flex items-center mb-4 border-b border-gray-100 pb-3">
                        <div className="bg-green-100 p-3 rounded-full mr-3">
                            <ShieldCheck className="text-green-600" size={24}/>
                        </div>
                        <div>
                            <h4 className="font-bold text-xl text-gray-800">Ecosoft</h4>
                            <span className="text-xs text-green-600 font-bold uppercase tracking-wider">Thai Localization Expert</span>
                        </div>
                    </div>
                    <div className="space-y-2 flex-grow">
                        <div className="flex items-start text-sm text-gray-600">
                            <Check size={16} className="text-green-500 mr-2 mt-1 shrink-0"/>
                            <span>เชี่ยวชาญระบบบัญชี/ภาษีไทย</span>
                        </div>
                        <div className="flex items-start text-sm text-gray-600">
                            <Check size={16} className="text-green-500 mr-2 mt-1 shrink-0"/>
                            <span>ประสบการณ์วางระบบกว่า 10 ปี</span>
                        </div>
                        <div className="flex items-start text-sm text-gray-600">
                            <Check size={16} className="text-green-500 mr-2 mt-1 shrink-0"/>
                            <span>บริการ Cloud & Maintenance (SLA)</span>
                        </div>
                    </div>
                    <div className="mt-5 pt-3 border-t border-gray-100">
                        <a href="https://ecosoft.co.th" target="_blank" rel="noreferrer" className="flex items-center justify-center w-full py-2 bg-gray-50 hover:bg-green-50 text-gray-700 hover:text-green-700 font-medium rounded-lg transition text-sm">
                            <Globe size={16} className="mr-2"/> ecosoft.co.th
                        </a>
                    </div>
                </div>

                {/* Partner 2: CRK Solution */}
                <div className="bg-white p-5 rounded-xl shadow-lg border-t-4 border-orange-500 flex flex-col h-full hover:shadow-xl transition">
                    <div className="flex items-center mb-4 border-b border-gray-100 pb-3">
                        <div className="bg-orange-100 p-3 rounded-full mr-3">
                            <Wrench className="text-orange-600" size={24}/>
                        </div>
                        <div>
                            <h4 className="font-bold text-xl text-gray-800">CRK Solution</h4>
                            <span className="text-xs text-orange-600 font-bold uppercase tracking-wider">Implementation Specialist</span>
                        </div>
                    </div>
                    <div className="space-y-2 flex-grow">
                        <div className="flex items-start text-sm text-gray-600">
                            <Check size={16} className="text-orange-500 mr-2 mt-1 shrink-0"/>
                            <span>บริการที่ปรึกษาและวางระบบครบวงจร</span>
                        </div>
                        <div className="flex items-start text-sm text-gray-600">
                            <Check size={16} className="text-orange-500 mr-2 mt-1 shrink-0"/>
                            <span>โดดเด่นด้าน Training & Support</span>
                        </div>
                        <div className="flex items-start text-sm text-gray-600">
                            <Check size={16} className="text-orange-500 mr-2 mt-1 shrink-0"/>
                            <span>ช่วยปรับแต่ง Workflow ให้เข้ากับธุรกิจ</span>
                        </div>
                    </div>
                    <div className="mt-5 pt-3 border-t border-gray-100">
                        <a href="https://www.crksolution.com/" target="_blank" rel="noreferrer" className="flex items-center justify-center w-full py-2 bg-gray-50 hover:bg-orange-50 text-gray-700 hover:text-orange-700 font-medium rounded-lg transition text-sm">
                            <Globe size={16} className="mr-2"/> crksolution.com
                        </a>
                    </div>
                </div>

            </div>
            
            <div className="text-center mt-2 shrink-0">
                <p className="text-[10px] md:text-xs text-gray-400">
                    *โลโก้และเครื่องหมายการค้าเป็นลิขสิทธิ์ของบริษัทนั้นๆ
                </p>
            </div>

            </div>
        )
    },

    // Slide 20: Academic Support (CMU & UP)
    {
        title: "การสนับสนุนจากภาคการศึกษา (Academic Support)",
        explanation: "มั่นใจได้ยิ่งขึ้น: ผนึกกำลัง 2 มหาวิทยาลัยชั้นนำ (CMU & UP) และภาครัฐ ร่วมสร้างนักพัฒนา ERPNext ในไทย",
        detailedExplanation: `
            <strong>ความร่วมมือทางวิชาการ (Academic Collaboration):</strong><br/>
            ระบบนิเวศที่แข็งแกร่ง ขับเคลื่อนโดยคณาจารย์ผู้เชี่ยวชาญ:<br/>
            
            <strong>1. Key Instructors:</strong><br/>
            • <strong>ผศ.ดร.นิรันดร์ พิสุทธอานนท์</strong> (คณะวิศวะฯ มช.) ผู้เชี่ยวชาญที่จัดอบรมมาอย่างต่อเนื่อง<br/>
            • <strong>อาจารย์เชาวน์ ปอแก้ว</strong> (อาจารย์ประจำสาขา วิศวกรรมซอฟต์แวร์ มหาวิทยาลัยพะเยา)<br/>
            
            <strong>2. การสนับสนุนจากภาครัฐ:</strong><br/>
            • โครงการ "Dev With ERPNext For The Future" โดย <strong>กรมส่งเสริมอุตสาหกรรม (DIPROM)</strong><br/>
            • มุ่งเน้นสร้าง "Open Source Software" ให้ผู้ประกอบการไทยเข้าถึงได้จริง
        `,
        content: (
            // แก้ไข: ใช้ justify-start เพื่อให้ Mobile ไม่ตกขอบ และเพิ่ม overflow-y-auto
            <div className="h-full flex flex-col justify-start md:justify-center space-y-4 md:space-y-6 overflow-y-auto pb-4 pt-2 md:pt-0">
            
            {/* Header */}
            <div className="text-center bg-purple-50 p-4 md:p-5 rounded-xl border border-purple-100 shrink-0">
                <h3 className="text-lg md:text-2xl font-bold text-purple-800 mb-1">
                "ผนึกกำลังวิชาการ สู่มาตรฐานอุตสาหกรรม"
                </h3>
                <p className="text-xs md:text-base text-purple-600 font-medium">
                มหาวิทยาลัยเชียงใหม่ (CMU) • มหาวิทยาลัยพะเยา (UP) • กรมส่งเสริมอุตสาหกรรม
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 shrink-0">
                
                {/* Left: Training Course */}
                <div className="bg-white p-4 md:p-5 rounded-xl shadow-lg border-l-4 border-purple-600 hover:shadow-xl transition group">
                    <div className="flex items-center mb-3 md:mb-4">
                    <div className="bg-purple-100 p-2 md:p-3 rounded-full mr-3 md:mr-4 group-hover:scale-110 transition-transform">
                        <GraduationCap className="text-purple-700" size={24}/> {/* size 24-32 responsive */}
                    </div>
                    <div>
                        <h4 className="font-bold text-base md:text-xl text-gray-800">Intensive Training</h4>
                        <span className="text-[10px] md:text-xs text-purple-600 font-bold uppercase tracking-wider">Dev With ERPNext</span>
                    </div>
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 mb-4 leading-relaxed">
                    หลักสูตรสร้างนักพัฒนา (Developer) แบบเข้มข้น สอนตั้งแต่พื้นฐานจนถึงการปรับแต่ง Code โดยความร่วมมือของคณาจารย์จาก มช. และ ม.พะเยา
                    </p>
                    
                    {/* Links Button Group */}
                    <div className="mt-2 pt-3 border-t border-gray-100 flex gap-2">
                        <a href="https://github.com/erp-cmu/training-2025-3" target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg transition text-xs md:text-sm font-bold">
                            <Github size={16} className="mr-2"/> เอกสารการอบรม
                        </a>
                        <a href="https://www.facebook.com/iecmu/posts/pfbid05M572RZNmWpiJ4xrm7tJWR4GRm4UPsHj6M3MtMmZtEiXD7FPHxPu3zgXuvRur7Hxl" target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-xs md:text-sm font-bold">
                            <Facebook size={16} className="mr-2"/> ภาพบรรยากาศ
                        </a>
                    </div>
                </div>

                {/* Right: Government & Open Source */}
                <div className="bg-white p-4 md:p-5 rounded-xl shadow-lg border-l-4 border-blue-500 hover:shadow-xl transition group">
                    <div className="flex items-center mb-3 md:mb-4">
                    <div className="bg-blue-100 p-2 md:p-3 rounded-full mr-3 md:mr-4 group-hover:scale-110 transition-transform">
                        <BookOpen className="text-blue-700" size={24}/>
                    </div>
                    <div>
                        <h4 className="font-bold text-base md:text-xl text-gray-800">Open Education</h4>
                        <span className="text-[10px] md:text-xs text-blue-600 font-bold uppercase tracking-wider">Supported by DIPROM</span>
                    </div>
                    </div>
                    <ul className="space-y-3">
                    <li className="flex items-start">
                        <Check className="text-green-500 mr-2 md:mr-3 mt-1 shrink-0" size={18}/>
                        <div>
                            <strong className="text-gray-800 text-xs md:text-sm block">ทุนสนับสนุนภาครัฐ</strong>
                            <p className="text-[10px] md:text-xs text-gray-500">กองพัฒนาดิจิทัลอุตสาหกรรม (กพด.) สนับสนุนให้ SMEs เข้าถึงเทคโนโลยี</p>
                        </div>
                    </li>
                    <li className="flex items-start">
                        <Check className="text-green-500 mr-2 md:mr-3 mt-1 shrink-0" size={18}/>
                        <div>
                            <strong className="text-gray-800 text-xs md:text-sm block">Knowledge Sharing</strong>
                            <p className="text-[10px] md:text-xs text-gray-500">แจก Slide และคู่มือการอบรมสู่สาธารณะ เพื่อลดความเหลื่อมล้ำ</p>
                        </div>
                    </li>
                    <li className="flex items-start">
                        <Check className="text-green-500 mr-2 md:mr-3 mt-1 shrink-0" size={18}/>
                        <div>
                            <strong className="text-gray-800 text-xs md:text-sm block">Alumni Network</strong>
                            <p className="text-[10px] md:text-xs text-gray-500">เครือข่ายศิษย์เก่าที่เข้มแข็ง คอยช่วยเหลือกันใน Community</p>
                        </div>
                    </li>
                    </ul>
                </div>

            </div>
            </div>
        )
    },

    // Slide 21: Final Conclusion (Fix Mobile Scrolling)
    {
        title: "บทสรุป: ปลดล็อกศักยภาพธุรกิจด้วย ERPNext",
        explanation: "วิสัยทัศน์: ให้ ERPNext ดูแลระบบหลังบ้าน เพื่อให้เรามีเวลาโฟกัสกับการเติบโตของธุรกิจ",
        detailedExplanation: `
            <strong>ทำไมต้องเปลี่ยนตอนนี้?</strong><br/>
            โลกธุรกิจหมุนเร็ว การใช้ Excel หรือโปรแกรมแยกส่วน (Silo) อาจทำให้เราวิ่งตามคู่แข่งไม่ทัน<br/>
            
            <strong>ERPNext ช่วยเราได้ทันที:</strong><br/>
            • <strong>ลดงานเอกสาร:</strong> เปลี่ยนเวลาที่ต้องทำงานซ้ำซ้อน ไปใช้ในการหาลูกค้าใหม่<br/>
            • <strong>เห็นภาพรวม:</strong> ผู้บริหารตัดสินใจได้คมขึ้น เพราะมีข้อมูล Real-time อยู่ในมือ<br/>
            • <strong>ลงทุนน้อยแต่ได้มาก:</strong> เริ่มต้นง่ายๆ ไม่ต้องเสี่ยงกับค่า License มหาศาล
        `,
        content: (
            <div className="flex flex-col justify-start md:justify-center min-h-full space-y-6 md:space-y-10 text-center pb-24 md:pb-0 pt-6 md:pt-0">
            
                <div className="space-y-2 md:space-y-4 shrink-0">
                    <div className="inline-block p-3 md:p-4 bg-blue-50 rounded-full mb-1 md:mb-2">
                        <Rocket size={48} className="text-blue-600 md:w-16 md:h-16" />
                    </div>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                    ให้ ERPNext ดูแลระบบหลังบ้าน<br/>
                    <span className="text-blue-600">เพื่อให้เราโฟกัสกับการเติบโต</span>
                    </h2>
                    <p className="text-sm md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
                        "เปลี่ยนความซับซ้อนให้เป็นระบบที่ลื่นไหล... เชื่อมโยงทุกฝ่ายเป็นหนึ่งเดียว<br className="hidden md:block"/>
                        ด้วยเครื่องมือที่ยืดหยุ่นและคุ้มค่าที่สุด"
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto w-full shrink-0 px-2">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 transform hover:scale-105 transition-transform duration-300">
                        <TrendingUp className="mx-auto text-green-500 mb-2" size={32}/>
                        <h4 className="font-bold text-gray-800 text-sm md:text-base">เพิ่มประสิทธิภาพ</h4>
                        <p className="text-xs md:text-sm text-gray-500">ลดงานซ้ำซ้อน 50%</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 transform hover:scale-105 transition-transform duration-300">
                        <PieChart className="mx-auto text-purple-500 mb-2" size={32}/>
                        <h4 className="font-bold text-gray-800 text-sm md:text-base">ตัดสินใจแม่นยำ</h4>
                        <p className="text-xs md:text-sm text-gray-500">ด้วยข้อมูล Real-time</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 transform hover:scale-105 transition-transform duration-300">
                        <Globe className="mx-auto text-orange-500 mb-2" size={32}/>
                        <h4 className="font-bold text-gray-800 text-sm md:text-base">ซอฟต์แวร์คุณภาพ</h4>
                        <p className="text-xs md:text-sm text-gray-500">Open Source ที่ผู้ใช้ทั่วโลกภาคภูมิใจ</p>
                    </div>
                </div>
                <div className="flex flex-col justify-center items-center space-y-3 mt-4 md:mt-8 shrink-0 w-full px-4">
                    <button className="w-full max-w-sm px-6 py-3 md:py-4 bg-blue-600 text-white rounded-lg font-bold shadow-lg hover:bg-blue-700 hover:scale-105 transition transform flex items-center justify-center text-sm md:text-base">
                        <Globe className="mr-2" size={18}/> ทดลองใช้ฟรี (Cloud Demo)
                    </button>
                    <button className="w-full max-w-sm px-6 py-3 md:py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-bold shadow-lg hover:bg-blue-50 hover:scale-105 transition transform flex items-center justify-center text-sm md:text-base">
                        <MessageSquare className="mr-2" size={18}/> ปรึกษาผู้เชี่ยวชาญ
                    </button>
                </div>
            </div>
        )}
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setExpandedExplanation(false); // Reset เมื่อเปลี่ยนสไลด์
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
        setExpandedExplanation(false);
    };

    return (
        <div className="fixed inset-0 bg-gray-100 font-sans flex flex-col h-[100dvh] overflow-hidden">
            
            {/* Wrapper หลัก - ให้เต็มจอและแบ่งส่วนชัดเจน */}
            <div className="w-full max-w-full h-full bg-white shadow-2xl flex flex-col relative">
                
                {/* --- ส่วนที่ 1: Header (ตรึงอยู่บนสุด) --- */}
                <div className="bg-slate-900 text-white p-3 md:p-4 flex justify-between items-center shrink-0 z-20 shadow-md">
                    <div className="flex-1 overflow-hidden pr-2">
                        <h1 className="text-lg md:text-2xl font-bold truncate">{slides[currentSlide].title}</h1>
                        {slides[currentSlide].subtitle && (
                        <p className="text-xs md:text-sm text-gray-400 mt-0.5 md:mt-1 truncate">{slides[currentSlide].subtitle}</p>
                        )}
                    </div>
                </div>

                {/* --- ส่วนที่ 2: Main Content (เลื่อนได้เฉพาะตรงนี้) --- */}
                {/* ใช้ flex-1 เพื่อให้กินพื้นที่ที่เหลือทั้งหมด */}
                <div className="flex-1 overflow-y-auto bg-gray-50 relative scroll-smooth">
                    <div className="px-4 pt-4 pb-8 md:px-8 md:pt-8 md:pb-12">
                        {slides[currentSlide].content}
                    </div>
                </div>

                {/* --- ส่วนที่ 3: Explanation Bar (ถ้ามี) - ตรึงอยู่เหนือปุ่มควบคุม --- */}
                {slides[currentSlide].explanation && (
                <div className="bg-yellow-50 border-t border-yellow-200 shrink-0 z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    <div className="max-w-5xl mx-auto">
                        <button 
                            onClick={() => setExpandedExplanation(!expandedExplanation)}
                            className="w-full p-3 md:p-4 flex items-start hover:bg-yellow-100 transition cursor-pointer focus:outline-none"
                        >
                            <div className="bg-yellow-200 p-1.5 md:p-2 rounded-full mr-3 md:mr-4 shrink-0">
                                <MessageSquare size={16} className="text-yellow-700 md:w-5 md:h-5"/>
                            </div>
                            <div className="flex-1 text-left min-w-0"> {/* min-w-0 ช่วย text truncate */}
                                <div className="flex items-center justify-between">
                                    <h4 className="font-bold text-yellow-800 text-xs md:text-sm uppercase">คำอธิบาย</h4>
                                    {expandedExplanation ? 
                                    <ChevronDown size={16} className="text-yellow-700 md:w-5 md:h-5"/> : 
                                    <ChevronUp size={16} className="text-yellow-700 md:w-5 md:h-5"/>
                                    }
                                </div>
                                {!expandedExplanation && (
                                    <p className="text-gray-700 text-xs md:text-base leading-relaxed mt-0.5 md:mt-1 truncate">
                                    {slides[currentSlide].explanation}
                                    </p>
                                )}
                            </div>
                        </button>

                        {/* Expanded Content */}
                        {expandedExplanation && (
                            <div className="px-3 pb-3 pt-0 pl-10 md:px-4 md:pb-4 md:pt-0 md:pl-16">
                                <div className="bg-white p-3 md:p-4 rounded-lg border-l-4 border-yellow-400 shadow-inner max-h-[30vh] overflow-y-auto custom-scrollbar">
                                    <p className="text-gray-800 font-medium mb-2 text-sm md:text-base">
                                    {slides[currentSlide].explanation}
                                    </p>
                                    {slides[currentSlide].detailedExplanation && <hr className="my-2 border-gray-200"/>}
                                    {slides[currentSlide].detailedExplanation && (
                                        <div className="text-gray-600 text-xs md:text-sm leading-relaxed space-y-2"
                                        dangerouslySetInnerHTML={{ __html: slides[currentSlide].detailedExplanation }}
                                        />
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                )}

                {/* --- ส่วนที่ 4: Controls (ตรึงอยู่ล่างสุด) --- */}
                <div className="bg-white p-3 md:p-4 border-t shrink-0 flex items-center justify-between safe-area-bottom z-40 shadow-[0_-2px_10px_rgba(0,0,0,0.1)]">
                    
                    {/* Prev Button */}
                    <button onClick={prevSlide} disabled={currentSlide === 0}
                        className={`flex items-center space-x-1 md:space-x-2 px-4 py-2 rounded-lg font-medium transition-colors text-sm md:text-base active:scale-95 transform ${currentSlide === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                        <ChevronLeft size={18} className="md:w-5 md:h-5" /> <span className="hidden md:inline">ก่อนหน้า</span>
                    </button>

                    {/* Page Selector */}
                    <div className="relative">
                        <button 
                            onClick={() => setShowMenu(!showMenu)}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors active:bg-gray-200"
                        >
                            <span className="text-sm font-mono font-bold text-gray-700">
                                {currentSlide + 1} <span className="text-gray-400">/</span> {slides.length}
                            </span>
                            <ChevronUp size={16} className={`text-gray-500 transition-transform duration-200 ${showMenu ? 'rotate-180' : ''}`}/>
                        </button>

                        {/* Popup Menu */}
                        {showMenu && (
                        <>
                            <div className="fixed inset-0 z-[-1]" onClick={() => setShowMenu(false)}></div>
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 w-64 md:w-72 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[50vh]">
                                <div className="p-2 bg-gray-50 border-b text-xs font-bold text-gray-500 uppercase tracking-wider flex justify-between items-center">
                                    <span>Go to Slide</span>
                                </div>
                                <div className="overflow-y-auto custom-scrollbar py-1">
                                    {slides.map((slide, index) => (
                                        <button
                                        key={index}
                                        onClick={() => {
                                            setCurrentSlide(index);
                                            setShowMenu(false);
                                            setExpandedExplanation(false);
                                        }}
                                        className={`w-full text-left px-3 py-2 text-xs md:text-sm border-b border-gray-50 last:border-0 hover:bg-blue-50 transition-colors flex items-start gap-2
                                            ${currentSlide === index ? 'bg-blue-50 text-blue-700 font-bold' : 'text-gray-700'}
                                        `}
                                        >
                                            <span className={`mt-0.5 text-[10px] px-1.5 py-0.5 rounded min-w-[20px] text-center ${currentSlide === index ? 'bg-blue-200 text-blue-800' : 'bg-gray-100 text-gray-500'}`}>
                                            {index + 1}
                                            </span>
                                            <span className="line-clamp-1">{slide.title}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </>
                        )}
                    </div>

                    {/* Next Button */}
                    <button onClick={nextSlide} disabled={currentSlide === slides.length - 1}
                        className={`flex items-center space-x-1 md:space-x-2 px-4 py-2 rounded-lg font-medium transition-colors text-sm md:text-base active:scale-95 transform ${currentSlide === slides.length - 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'}`}>
                        <span className="hidden md:inline">ถัดไป</span> <ChevronRight size={18} className="md:w-5 md:h-5" />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default PresentationDeck;
