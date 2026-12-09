import type { LocaleData } from "./types";

export const vi: LocaleData = {
  meta: {
    description:
      "Portfolio cá nhân giới thiệu dự án, kỹ năng và kinh nghiệm làm việc.",
  },
  nav: [
    { label: "Trang chủ", href: "#home" },
    { label: "Giới thiệu", href: "#about" },
    { label: "Kinh nghiệm", href: "#experience" },
    { label: "Dự án", href: "#projects" },
    { label: "Liên hệ", href: "#contact" },
  ],
  header: {
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
  },
  profile: {
    role: "Kỹ sư phần mềm Full-Stack",
    location: "TP. Hồ Chí Minh, Việt Nam",
    hero: {
      greeting: {
        before: "Xin chào! Tôi là Chấn Vinh, một ",
        highlight: "Kỹ sư phần mềm Full-Stack",
        after: " tại Việt Nam",
      },
      subtitle: {
        line1: "Tôi thích giải quyết vấn đề và",
        line2: {
          before: "xây dựng những ",
          highlight: "trải nghiệm web tốt hơn.",
        },
      },
      resumeButton: "CV của tôi",
    },
    about: {
      sectionLabel: "Giới thiệu & Kỹ năng",
      introTitle: "Xin chào! Tôi là {name}, {role}",
      intro:
        "Kỹ sư phần mềm Full-Stack với hơn 4 năm kinh nghiệm phát triển ứng dụng web doanh nghiệp cho khách hàng trong lĩnh vực ngân hàng, y tế, giáo dục và tài chính, bao gồm khách hàng Nhật Bản. Thế mạnh: React/Next.js + TypeScript ở frontend và REST API bằng ASP.NET Core, Java Spring Boot, PHP Laravel. Làm việc trực tiếp với khách hàng từ khâu yêu cầu đến UAT, đảm nhận vai trò trưởng nhóm phụ (sub-leader) và hướng dẫn lập trình viên mới. Ba lần đạt giải Dự án của năm (Project of the Year) tại ISB Vietnam.",
      expertiseTitle: "Giao tiếp với khách hàng & học hỏi liên tục",
      expertise:
        "Tôi đọc hiểu, làm rõ và xác nhận đặc tả, yêu cầu nghiệp vụ với khách hàng bằng tiếng Anh, và có kinh nghiệm làm việc với khách hàng Nhật Bản. Hiện đang học kiến trúc Microservices, CI/CD với GitHub Actions và AWS.",
      techStackTitle: "Công nghệ sử dụng",
    },
  },
  experience: {
    title: "Kinh nghiệm",
    subtitle:
      "5 dự án doanh nghiệp tại ISB Vietnam (IVC) trong lĩnh vực ngân hàng, nhà hàng - khách sạn, giáo dục, y tế và tài chính, ở vai trò trưởng nhóm phụ và làm việc trực tiếp với khách hàng.",
    techStackLabel: "Công nghệ:",
    productivityLabel: "Công cụ năng suất:",
    items: {
      fis: {
        role: "Financial Information System · Lập trình viên Full-Stack · Nhóm 7 người · 06/2026 - Hiện tại",
        highlights: [
          "Phụ trách trọn vẹn các mô-đun tạo, hiển thị PDF và chữ ký số (frontend Vue.js/Quasar, dịch vụ ASP.NET Core).",
          "Xây dựng API ASP.NET Core và truy vấn SQL Server cho siêu dữ liệu tài liệu, quản lý phiên bản, trạng thái phê duyệt và lịch sử ký số.",
          "Tổ chức quản lý trạng thái phía frontend bằng Pinia và xây dựng các thành phần Quasar tái sử dụng cho danh sách, xem trước và màn hình phê duyệt tài liệu.",
          "Chuyển các quy tắc tuân thủ và quy trình tài liệu của các bên liên quan thành thiết kế kỹ thuật; phân tích và sửa nhanh lỗi trong giai đoạn UAT của khách hàng.",
          "Viết kiểm thử đơn vị bằng Vitest cho logic trạng thái tài liệu và ký số; áp dụng GitHub Copilot để viết mã dịch vụ và tạo kịch bản kiểm thử, giảm 20% thời gian bàn giao tính năng.",
        ],
      },
      pubcare: {
        role: "Pubcare — SaaS quản lý hàng chờ phòng khám · Lập trình viên Full-Stack · Nhóm 5 người · 04/2026 - Hiện tại",
        highlights: [
          "Xây dựng chức năng xếp hàng chờ khám, đặt lịch hẹn trực tuyến và thông báo tự động bằng Next.js và Laravel.",
          "Triển khai RBAC và kiểm tra dữ liệu chặt chẽ cho API của nhân viên y tế; tái cấu trúc quản lý trạng thái phía frontend.",
          "Thiết kế bảng MySQL cho bệnh nhân, lịch hẹn, phiếu xếp hàng và vai trò nhân viên; triển khai migration, model Eloquent và kiểm tra dữ liệu đầu vào bằng Laravel.",
          "Xây dựng màn hình trạng thái hàng chờ thời gian thực cho lễ tân và bác sĩ, cùng form đặt lịch nhiều bước bằng React Hook Form.",
          "Thiết lập môi trường phát triển bằng Docker để mọi lập trình viên dùng chung một cấu hình; viết kiểm thử Jest cho các thành phần đặt lịch và hàng chờ.",
          "Dẫn dắt trao đổi yêu cầu với khách hàng và xử lý các vấn đề nghiêm trọng trong UAT trước khi phát hành.",
        ],
      },
      ucaro: {
        role: "University Admission & Registration System · Lập trình viên Frontend · Nhóm 10 người · 05/2025 - 04/2026 · ★ Dự án của năm",
        highlights: [
          "Xây dựng luồng tuyển sinh và đăng ký nhiều bước, responsive, thân thiện SEO và lưu giữ trạng thái.",
          "Tạo thư viện thành phần biểu mẫu tái sử dụng có kiểm tra dữ liệu (React Hook Form + Yup), tăng 15% hiệu suất phát triển của nhóm và giảm lỗi khi gửi biểu mẫu.",
          "Tích hợp REST API cho nộp hồ sơ, tải lên tài liệu, theo dõi trạng thái hồ sơ và tra cứu kết quả.",
          "Triển khai đa ngôn ngữ (i18n) và áp dụng Next.js SSR/SSG, chia nhỏ mã (code splitting) và tải trang theo nhu cầu (lazy loading).",
          "Duy trì độ bao phủ kiểm thử đơn vị với Jest và tiêu chuẩn lập trình frontend nhất quán.",
        ],
      },
      nehop: {
        role: "Hospitality Management System · Lập trình viên Full-Stack · Nhóm 20 người · 05/2024 - 05/2025",
        highlights: [
          "Viết tài liệu Thiết kế chi tiết (DD) và Kiểm thử đơn vị (UT) cho các tính năng từ đầu đến cuối.",
          "Phát triển REST API bằng Spring Boot cho xếp hàng đặt chỗ, đặt bàn và tính hóa đơn.",
          "Triển khai xác thực JWT và phân quyền theo vai trò cho nhân viên, quản lý và quản trị viên trong Spring Boot.",
          "Thiết kế và tối ưu cấu trúc dữ liệu, truy vấn PostgreSQL để đảm bảo tính nhất quán dữ liệu và hiệu năng.",
          "Xây dựng giao diện tương thích mọi màn hình và thành phần biểu mẫu tái sử dụng bằng Next.js và React Hook Form.",
          "Thống nhất đặc tả API với nhóm frontend bằng bộ request Postman.",
        ],
      },
      "core-banking": {
        role: "Banking Transaction System · Lập trình viên Frontend · Nhóm 15 người · 05/2022 - 05/2024 · ★ Dự án của năm 2023 & 2024",
        highlights: [
          "Phát triển các mô-đun ngân hàng cốt lõi (xử lý gửi tiền và cho vay) bằng Next.js và TypeScript.",
          "Xử lý an toàn các luồng giao dịch bất đồng bộ và các tác vụ gọi API bằng Redux Saga.",
          "Xây dựng các màn hình nhiều dữ liệu (danh sách giao dịch, bộ lọc, phân trang, luồng phê duyệt) và hiển thị UI theo quyền.",
          "Đóng góp thành phần tái sử dụng cho hệ thống thiết kế (design system) nội bộ dùng chung giữa các nhóm.",
          "Viết test bằng Jest và React Testing Library cho form giao dịch và quy tắc kiểm tra dữ liệu.",
          "Đánh giá mã nguồn và hướng dẫn lập trình viên mới về các phương pháp tốt nhất cho frontend.",
        ],
      },
    },
  },
  projects: {
    title: "Dự án cá nhân",
    subtitle: "Các dự án tôi tự xây dựng một mình, từ đầu đến cuối.",
    techStackLabel: "Công nghệ:",
    items: {
      "document-template-library": {
        role: "Document Template Library · Lập trình viên Full-Stack",
        highlights: [
          "Xây dựng web app chọn mẫu Word (hợp đồng, báo cáo), chỉnh sửa bằng trình soạn thảo rich-text và xuất lại file .docx.",
          "Viết API Express chuyển đổi DOCX→HTML (mammoth) và HTML→DOCX, lưu tệp riêng cho từng người dùng và chống tấn công path traversal; kiểm thử đơn vị bằng Node.js test runner.",
        ],
      },
      "tutor-app": {
        role: "Tutor Marketplace Platform · Lập trình viên Full-Stack",
        highlights: [
          "Xây dựng nền tảng thuê gia sư với vai trò học viên, gia sư và quản trị viên: yêu cầu đặt lịch, buổi học, tài liệu, bài tập, bài nộp và thông báo trên cơ sở dữ liệu Prisma gồm 17 bảng.",
          "Triển khai đăng nhập NextAuth, xác thực email, phân quyền trang theo vai trò và kiểm tra dữ liệu đầu vào API bằng Zod.",
          "Tích hợp LLM API để gợi ý chấm bài và soạn nháp giáo án từ PDF tải lên, có giới hạn số lượt gọi.",
        ],
      },
    },
  },
  contact: {
    title: "Liên hệ",
    subtitle:
      "Bạn có dự án cần thực hiện hoặc muốn kết nối? Tôi rất sẵn lòng lắng nghe.",
    info: {
      email: "Email",
      phone: "Điện thoại",
      location: "Địa chỉ",
    },
    form: {
      name: "Họ tên",
      email: "Email",
      message: "Tin nhắn",
      namePlaceholder: "Nhập họ tên của bạn",
      emailPlaceholder: "ban@example.com",
      messagePlaceholder: "Hãy kể cho tôi về dự án của bạn...",
      submit: "Gửi tin nhắn",
      submitted: "Đã gửi tin nhắn!",
    },
  },
  footer: {
    copyright: "Hồ sơ cá nhân. Xây dựng bằng React & Tailwind CSS.",
  },
};
