export const translations = {
  th: {
    nav: {
      cars: "รถยนต์",
      calendar: "ปฏิทิน",
      dashboard: "แดชบอร์ด",
      login: "เข้าสู่ระบบ",
      logout: "ออกจากระบบ",
      admin: "แอดมิน",
    },
    home: {
      heroTitle: "ระบบจองรถสำนักงานที่",
      heroTitleAccent: "ทันสมัยที่สุด",
      heroSubtitle: "จัดการกองยานพาหนะของคุณด้วยระบบตรวจสอบ AI และประสบการณ์การจองที่ราบรื่น",
      browseCars: "ดูรถทั้งหมด",
      getStarted: "เริ่มต้นใช้งาน",
      features: {
        quickBooking: {
          title: "จองรวดเร็ว",
          desc: "จองรถที่ว่างได้ในไม่กี่วินาทีด้วยอินเทอร์เฟซที่ใช้งานง่าย",
        },
        aiInspection: {
          title: "ตรวจสอบด้วย AI",
          desc: "ระบบตรวจสอบสภาพรถอัตโนมัติด้วย Gemini AI เพื่อความปลอดภัย",
        },
        analytics: {
          title: "การวิเคราะห์",
          desc: "แดชบอร์ดที่ครอบคลุมสำหรับแอดมินเพื่อติดตามการใช้งาน",
        },
      },
    },
    cars: {
      title: "ยานพาหนะของเรา",
      availableCount: "คันที่พร้อมใช้งาน",
      plateNumber: "ทะเบียนรถ",
      bookNow: "จองเลย",
      notAvailable: "ไม่ว่าง",
      loading: "กำลังโหลดข้อมูลรถ...",
      noCars: "ไม่พบข้อมูลรถในระบบ กรุณาติดต่อแอดมิน",
    },
    login: {
      title: "เข้าสู่ระบบ",
      registerTitle: "สร้างบัญชี",
      lineLogin: "เข้าสู่ระบบด้วย LINE",
      orEmail: "หรือใช้อีเมล",
      fullName: "ชื่อ-นามสกุล",
      email: "อีเมล",
      password: "รหัสผ่าน",
      signInBtn: "ลงชื่อเข้าใช้",
      registerBtn: "สมัครสมาชิก",
      haveAccount: "มีบัญชีอยู่แล้ว? เข้าสู่ระบบ",
      noAccount: "ยังไม่มีบัญชี? สมัครสมาชิก",
      processing: "กำลังดำเนินการ...",
    },
    booking: {
      title: "คำขอจองรถ",
      startDate: "วันที่และเวลาเริ่มต้น",
      endDate: "วันที่และเวลาสิ้นสุด",
      purpose: "วัตถุประสงค์การใช้งาน",
      purposePlaceholder: "เช่น ไปพบลูกค้าที่กรุงเทพฯ",
      submit: "ส่งคำขอจอง",
      submitting: "กำลังส่งข้อมูล...",
      success: "ส่งคำขอจองสำเร็จ!",
    },
    status: {
      Available: "ว่าง",
      "In Use": "กำลังใช้งาน",
      Maintenance: "ซ่อมบำรุง",
      Pending: "รออนุมัติ",
      Approved: "อนุมัติแล้ว",
      Completed: "เสร็จสิ้น",
      Cancelled: "ยกเลิก",
    }
  },
  en: {
    nav: {
      cars: "Cars",
      calendar: "Calendar",
      dashboard: "Dashboard",
      login: "Login",
      logout: "Logout",
      admin: "Admin",
    },
    home: {
      heroTitle: "The Most Modern",
      heroTitleAccent: "Office Car Booking",
      heroSubtitle: "Streamline your fleet management with AI-powered inspections and a seamless experience.",
      browseCars: "Browse Cars",
      getStarted: "Get Started",
      features: {
        quickBooking: {
          title: "Quick Booking",
          desc: "Book any available car in seconds with our intuitive interface.",
        },
        aiInspection: {
          title: "AI Inspection",
          desc: "Automated car condition checks using Gemini AI for safety.",
        },
        analytics: {
          title: "Fleet Analytics",
          desc: "Comprehensive dashboard for admins to track usage and data.",
        },
      },
    },
    cars: {
      title: "Our Fleet",
      availableCount: "cars available",
      plateNumber: "Plate Number",
      bookNow: "Book Now",
      notAvailable: "Not Available",
      loading: "Loading cars...",
      noCars: "No cars found. Please contact an administrator.",
    },
    login: {
      title: "Login",
      registerTitle: "Create Account",
      lineLogin: "Sign in with LINE",
      orEmail: "OR EMAIL",
      fullName: "Full Name",
      email: "Email Address",
      password: "Password",
      signInBtn: "Sign In",
      registerBtn: "Register",
      haveAccount: "Already have an account? Sign In",
      noAccount: "Don't have an account? Register Now",
      processing: "Processing...",
    },
    booking: {
      title: "Request Booking",
      startDate: "Start Date & Time",
      endDate: "End Date & Time",
      purpose: "Purpose of Use",
      purposePlaceholder: "e.g. Client meeting in Bangkok",
      submit: "Submit Request",
      submitting: "Submitting...",
      success: "Booking request submitted successfully!",
    },
    status: {
      Available: "Available",
      "In Use": "In Use",
      Maintenance: "Maintenance",
      Pending: "Pending",
      Approved: "Approved",
      Completed: "Completed",
      Cancelled: "Cancelled",
    }
  }
};

export type Language = 'th' | 'en';
export type TranslationType = typeof translations.th;
