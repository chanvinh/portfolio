import type { LocaleData } from "./types";

export const vi: LocaleData = {
  meta: {
    description:
      "Ung Chấn Vinh — Kỹ sư phần mềm Full-Stack (thiên Frontend): React, Next.js, TypeScript. Case study dự án enterprise, dự án cá nhân và kinh nghiệm.",
  },
  nav: {
    links: [
      { id: "case-studies", label: "Case Study" },
      { id: "experience", label: "Kinh nghiệm" },
      { id: "stack", label: "Kiến trúc & Stack" },
      { id: "contact", label: "Liên hệ" },
    ],
    downloadCv: "Tải CV",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    skipToContent: "Bỏ qua tới nội dung",
    switchToLight: "Chuyển sang giao diện sáng",
    switchToDark: "Chuyển sang giao diện tối",
    language: "Ngôn ngữ",
  },
  hero: {
    eyebrow: "Ung Chan Vinh · Full-Stack Software Engineer",
    title: "Kiến trúc Frontend và triển khai Full-Stack cho hệ thống web enterprise.",
    lead:
      "Hơn 4 năm xây dựng ứng dụng web enterprise cho khách hàng ngân hàng, y tế, giáo dục và tài chính, bao gồm khách hàng Nhật Bản. Thế mạnh frontend với React, Next.js và TypeScript, cùng kinh nghiệm backend xây dựng REST API trên ASP.NET Core, Java Spring Boot và PHP Laravel. Làm việc trực tiếp với khách hàng từ requirement đến UAT, đảm nhận vai trò sub-leader và mentor cho các bạn junior. Ba lần đạt giải Project of the Year tại ISB Vietnam.",
    availability: "Sẵn sàng cho vị trí Middle+ / Senior Full-Stack & Frontend",
    primaryCta: "Xem Case Study",
    secondaryCta: "Liên hệ",
    metrics: [
      { value: "4+", label: "Năm kinh nghiệm" },
      { value: "3×", label: "Project of the Year tại ISB Vietnam" },
      { value: "5", label: "Hệ thống enterprise đã triển khai" },
      { value: "Client-facing", label: "Sub-leader & mentor" },
    ],
  },
  caseStudies: {
    eyebrow: "01 — Case Study",
    title: "Các dự án kỹ thuật tiêu biểu",
    subtitle:
      "Dự án enterprise thực hiện tại ISB Vietnam. Tên khách hàng và thông tin bảo mật đã được lược bỏ.",
    teamOf: "Team {n} người",
    contextLabel: "Bối cảnh & Quy mô",
    ownershipLabel: "Phạm vi phụ trách & Kiến trúc",
    impactLabel: "Quyết định chính & Tác động",
    stackLabel: "Stack",
    expand: "Xem chi tiết",
    collapse: "Thu gọn",
    items: {
      fis: {
        title: "Financial Information System",
        domain: "Tài chính · Tuân thủ chứng từ",
        role: "Full-Stack Developer",
        summary:
          "Luồng tạo, hiển thị PDF và ký số end-to-end, kèm trạng thái phê duyệt và lịch sử audit chữ ký.",
        headline: "−20% thời gian delivery tính năng",
        context:
          "Nền tảng chứng từ tài chính: tài liệu được tạo, quản lý phiên bản, phê duyệt và ký số theo quy tắc tuân thủ và quy trình chứng từ của stakeholder. Team 7 người.",
        ownership: [
          "Phụ trách end-to-end module tạo PDF, hiển thị PDF và ký số: frontend Vue.js/Quasar và service ASP.NET Core.",
          "Xây dựng API ASP.NET Core và truy vấn SQL Server cho metadata, phiên bản, trạng thái phê duyệt và lịch sử audit chữ ký.",
          "Tổ chức state frontend bằng Pinia và xây dựng component Quasar tái sử dụng cho danh sách, xem trước và màn hình phê duyệt.",
        ],
        impact: [
          "Áp dụng GitHub Copilot để sinh code service và test case, giảm 20% thời gian delivery tính năng.",
          "Chuyển hoá quy tắc tuân thủ và quy trình chứng từ thành thiết kế kỹ thuật.",
          "Phân tích và hot-fix lỗi trong giai đoạn UAT với khách hàng.",
          "Viết unit test Vitest cho logic trạng thái chứng từ và ký số.",
        ],
      },
      pubcare: {
        title: "Pubcare — Clinic Queue Management SaaS",
        domain: "Y tế · SaaS",
        role: "Full-Stack Developer",
        summary:
          "Xếp hàng bệnh nhân, đặt lịch khám online và thông báo tự động, cùng màn hình hàng đợi real-time cho lễ tân và bác sĩ.",
        headline: "Dẫn dắt requirement → UAT với khách hàng",
        context:
          "SaaS quản lý hàng đợi phòng khám cho lễ tân và bác sĩ. Team 5 người, làm việc trực tiếp với khách hàng về requirement.",
        ownership: [
          "Xây dựng tính năng xếp hàng bệnh nhân, đặt lịch online và thông báo tự động với Next.js và Laravel.",
          "Thiết kế bảng MySQL cho bệnh nhân, lịch hẹn, phiếu xếp hàng và vai trò nhân viên; viết Laravel migration, Eloquent model và request validation.",
          "Xây dựng màn hình trạng thái hàng đợi real-time và form đặt lịch nhiều bước với React Hook Form.",
        ],
        impact: [
          "Triển khai RBAC và validation chặt chẽ cho API dành cho nhân viên y tế.",
          "Dẫn dắt thảo luận requirement với khách hàng và xử lý các UAT blocker nghiêm trọng trước khi release.",
          "Dựng môi trường local bằng Docker để mọi developer chạy cùng một stack.",
          "Refactor quản lý state frontend; viết Jest test cho component đặt lịch và hàng đợi.",
        ],
      },
      admission: {
        title: "University Admission & Registration System",
        domain: "Giáo dục · Public-facing",
        role: "Frontend Developer",
        summary:
          "Luồng tuyển sinh và đăng ký nhiều bước, responsive, thân thiện SEO, giữ state xuyên suốt và hỗ trợ đa ngôn ngữ.",
        headline: "+15% hiệu suất phát triển của team",
        context:
          "Cổng tuyển sinh công khai: nộp hồ sơ, upload tài liệu, theo dõi trạng thái và tra cứu kết quả, đa ngôn ngữ. Team 10 người.",
        ownership: [
          "Xây dựng thư viện form component tái sử dụng có validation (React Hook Form + Yup) cho cả team.",
          "Xây dựng luồng tuyển sinh và đăng ký nhiều bước với state được lưu giữ.",
          "Áp dụng Next.js SSR/SSG, code splitting, lazy-loaded route; triển khai i18n.",
          "Tích hợp REST API cho nộp hồ sơ, upload tài liệu, theo dõi trạng thái và tra cứu kết quả.",
        ],
        impact: [
          "Thư viện form dùng chung giúp tăng 15% hiệu suất phát triển của team và giảm lỗi khi submit form.",
          "Duy trì unit test coverage bằng Jest và chuẩn coding frontend thống nhất.",
          "Project of the Year, ISB Vietnam (01/2026).",
        ],
      },
      banking: {
        title: "Banking Transaction System",
        domain: "Ngân hàng · Giao dịch lõi",
        role: "Frontend Developer",
        summary:
          "Module lõi tiền gửi và cho vay, luồng giao dịch bất đồng bộ an toàn và các màn hình phê duyệt nhiều dữ liệu.",
        headline: "2× Project of the Year",
        context: "Các module web lõi ngân hàng cho nghiệp vụ tiền gửi và cho vay, team 15 người.",
        ownership: [
          "Phát triển module lõi ngân hàng (tiền gửi, cho vay) với Next.js và TypeScript.",
          "Xử lý luồng giao dịch bất đồng bộ và side effect của API một cách an toàn với Redux Saga.",
          "Xây dựng màn hình nhiều dữ liệu (danh sách giao dịch, bộ lọc, phân trang, luồng phê duyệt) với UI hiển thị theo quyền.",
        ],
        impact: [
          "Đóng góp component tái sử dụng cho design system nội bộ dùng chung giữa các team.",
          "Viết test Jest và React Testing Library cho form giao dịch và quy tắc validation.",
          "Review code và mentor các bạn junior về best practice frontend.",
          "Project of the Year, ISB Vietnam (01/2023 và 01/2024).",
        ],
      },
    },
  },
  projects: {
    eyebrow: "02 — Cá nhân & R&D",
    title: "Dự án cá nhân tiêu biểu",
    subtitle: "Tự xây dựng end-to-end, mã nguồn công khai trên GitHub.",
    source: "Mã nguồn trên GitHub",
    items: {
      "tutor-app": {
        title: "Tutor Marketplace Platform",
        summary:
          "Nền tảng thuê gia sư với 3 vai trò học viên, gia sư, admin: yêu cầu đặt lịch, buổi học, tài liệu, bài tập, bài nộp và thông báo.",
        points: [
          { label: "Schema", text: "Prisma schema 17 model trên PostgreSQL." },
          { label: "Bảo mật", text: "Đăng nhập NextAuth, xác thực email, route phân quyền theo vai trò và input API được validate bằng Zod." },
          { label: "AI", text: "Tích hợp LLM API gợi ý chấm bài và soạn giáo án từ PDF upload, có rate limiting." },
        ],
      },
      "document-template-library": {
        title: "Document Template Library",
        summary:
          "Chọn mẫu Word (hợp đồng, báo cáo), chỉnh sửa trong rich-text editor và xuất lại file .docx.",
        points: [
          { label: "API", text: "Express API chuyển đổi DOCX→HTML (mammoth) và HTML→DOCX." },
          { label: "Bảo mật", text: "Lưu file theo từng người dùng, chống path traversal." },
          { label: "Testing", text: "Unit test bằng Node.js test runner." },
        ],
      },
    },
  },
  career: {
    eyebrow: "03 — Kinh nghiệm",
    title: "Lộ trình sự nghiệp & vai trò dẫn dắt",
    subtitle:
      "Năm dự án enterprise tại một công ty, phát triển từ frontend developer lên full-stack engineer làm việc trực tiếp với khách hàng.",
    company: "ISB Vietnam (IVC) — Full-Stack Software Engineer",
    companyMeta: "Outsourcing phần mềm · TP. Hồ Chí Minh · 05/2022 – Nay",
    items: [
      {
        period: "04/2026 – Nay",
        role: "Full-Stack Developer · client-facing",
        project: "Pubcare · Financial Information System",
        body: "Phụ trách module end-to-end trên Next.js/Laravel và Vue.js/ASP.NET Core; dẫn dắt thảo luận requirement với khách hàng và xử lý lỗi UAT.",
      },
      {
        period: "05/2025 – 04/2026",
        role: "Frontend Developer",
        project: "University Admission & Registration System",
        body: "Xây dựng thư viện form có validation dùng chung, tăng 15% hiệu suất phát triển của team.",
        award: "Project of the Year 01/2026",
      },
      {
        period: "05/2024 – 05/2025",
        role: "Full-Stack Developer",
        project: "Hospitality Management System · Team 20 người",
        body: "REST API Spring Boot cho xếp hàng đặt chỗ, đặt bàn và thanh toán; JWT và phân quyền theo vai trò; thiết kế và tối ưu schema PostgreSQL; giao diện responsive và form tái sử dụng với Next.js, React Hook Form; thống nhất API contract qua Postman; viết tài liệu Detailed Design và Unit Test.",
      },
      {
        period: "05/2022 – 05/2024",
        role: "Frontend Developer",
        project: "Banking Transaction System",
        body: "Module lõi tiền gửi và cho vay; đóng góp cho design system nội bộ; review code và mentor junior.",
        award: "Project of the Year 01/2023 & 01/2024",
      },
    ],
    leadershipTitle: "Dẫn dắt & làm việc với khách hàng",
    leadership: [
      "Sub-leader và developer làm việc trực tiếp với khách hàng tại ISB Vietnam.",
      "Làm việc với khách hàng từ requirement đến UAT, bao gồm khách hàng Nhật Bản.",
      "Đọc, làm rõ và xác nhận spec, yêu cầu nghiệp vụ bằng tiếng Anh (B1, Axcela 02/2025).",
      "Review code và mentor junior về best practice frontend.",
    ],
    educationTitle: "Học vấn",
    education: ["Đại học Công nghệ TP.HCM (HUTECH)", "Cử nhân Công nghệ Thông tin · 2018 – 04/2022"],
  },
  stack: {
    eyebrow: "04 — Kiến trúc & Stack",
    title: "Tech stack theo nhóm năng lực",
    subtitle: "Những công nghệ tôi đã dùng để đưa sản phẩm lên production, đúng như trong CV.",
    groups: {
      frontend: { title: "Frontend Architecture", note: "SPA và SSR, quản lý state, form có validation, i18n." },
      backend: { title: "Backend & APIs", note: "REST API trên .NET, Java và PHP; thống nhất API contract qua Postman." },
      data: { title: "Data & Security", note: "Thiết kế schema quan hệ, tối ưu truy vấn, xác thực và phân quyền theo vai trò." },
      quality: { title: "Testing & DevOps / AI Workflow", note: "Unit test, tài liệu thiết kế, môi trường dev bằng container, code với AI." },
    },
    familiarLabel: "Có kinh nghiệm cơ bản",
    learningLabel: "Đang học",
  },
  contact: {
    eyebrow: "05 — Liên hệ",
    title: "Cùng trao đổi về vị trí Middle+ / Senior tiếp theo.",
    body: "Tôi sẵn sàng cho vị trí Full-Stack hoặc Frontend Engineer. Email là cách nhanh nhất để liên hệ.",
    copy: "Sao chép email",
    copied: "Đã sao chép email",
    copyFailed: "Không sao chép được — vui lòng chọn địa chỉ thủ công",
    emailLabel: "Email",
    phoneLabel: "Điện thoại",
    locationLabel: "Địa điểm",
    location: "TP. Hồ Chí Minh, Việt Nam",
  },
  footer: { note: "Xây dựng với React, TypeScript & Tailwind CSS." },
};
