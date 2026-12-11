import { Headphones } from "lucide-react";
import { Link } from "react-router-dom";

const data = [
  {
    path: "/viettel-ca",
    image: "src/assets/images/ViettelCA.png",
    title: "ViettelCA",
    desc: "Viettel CA - Chữ ký số Viettel (hay còn gọi là Chứng thư số Viettel) là dịch vụ giải pháp hiện đại an toàn và bảo mật, toàn bộ thông tin dữ liệu được xử lý mã hóa và đảm bảo tính đầy đủ của doanh nghiệp. Chữ ký số dùng để ký số hóa điện tử thay cho chữ ký tay thông thường trên các loại văn bản hoặc tài liệu số thông qua mạng Internet.",
  },
  {
    path: "/sinvoice",
    image: "src/assets/images/SInvoice.png",
    title: "SInvoice",
    desc: "Sinvoice giúp doanh nghiệp khởi tạo, lập, gửi, nhận, quản lý hóa đơn bằng phương tiện điện tử, ký bằng chữ ký số và có giá trị pháp lý như hóa đơn giấy. SInvoice phục vụ mọi khách hàng có nhu cầu, đủ điều kiện theo quy định Pháp luật. Dịch vụ cung cấp từ 2016, liên tục cải tiến đáp ứng yêu cầu sử dụng của khách hàng cũng như nghiệp vụ quản lý từ cơ quan Nhà nước.",
  },
  {
    path: "/vbhxh",
    image: "src/assets/images/vBHXH.png",
    title: "Vbhxh",
    desc: "vBHXH là dịch vụ giải pháp kê khai bảo hiểm điện tử được Viettel cung cấp giúp các tổ chức doanh nghiệp, đơn vị hành chính sự nghiệp hoặc người sử dụng lao động thực hiện quản lý hồ sơ bảo hiểm xã hội điện tử, đồng thời đáp ứng đầy đủ toàn diện các chuẩn định dạng dữ liệu theo yêu cầu của cơ quan BHXH tại Việt Nam trong các thủ tục giao dịch điện tử.",
  },
  {
    path: "/vcontract",
    image: "src/assets/images/vContract.jpg",
    title: "Vcontract",
    desc: "Hợp đồng điện tử Viettel (vContract) cho phép doanh nghiệp quản lý và ký số các loại hợp đồng, tài liệu với khách hàng, đối tác qua internet. Hợp đồng điện tử Viettel đáp ứng các quy định của pháp luật và là giải pháp thay thế hợp đồng giấy hiệu quả, có giá trị pháp lý như việc ký kết hợp đồng giấy theo phương thức truyền thống.",
  },
  {
    path: "/combo",
    image: "src/assets/images/Combo.png",
    title: "Combo",
    desc: "Combo được định nghĩa hình thức bán hàng kết hợp nhiều sản phẩm hoặc dịch vụ cùng với nhau, nhằm mục đích tạo ra mức chi phí tiết kiệm hơn so với khi mua đơn lẻ, đồng thời giúp thúc đẩy và khuyến khích một hoặc nhiều khách hàng đặt mua với số lượng nhiều hơn tại cùng một thời điểm. Phí đăng ký của các gói cước combo được chiết khấu cao lên đến 15%.",
  },
];

function ServiceCard({ s }) {
  return (
    <div className="flex flex-col rounded-2xl border border-red-200 bg-white shadow-sm transition hover:shadow-md h-full">
      <div className="flex h-32 items-center justify-center border-b border-red-200 p-6">
        <img
          src={s.image}
          alt={s.title}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col items-center p-6 text-center">
        {/* ĐÃ THÊM HIỆU ỨNG PHÓNG TO CHỮ Ở ĐÂY */}
        <p className="text-[13px] leading-6 text-slate-600 transition-all duration-300 hover:scale-105 hover:text-slate-900 cursor-default">
          {s.desc}
        </p>

        <div className="mt-auto pt-6 w-full">
          <Link
            to={s.path}
            className="inline-block rounded-lg border border-slate-400 px-6 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 hover:text-viettel hover:border-viettel"
          >
            Xem chi tiết
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const topRowData = data.slice(0, 3);
  const bottomRowData = data.slice(3, 5);

  return (
    <div>
      {/* Phần Danh sách thẻ dịch vụ */}
      <section className="container-page py-16 space-y-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topRowData.map((s) => (
            <ServiceCard key={s.title} s={s} />
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-center gap-6">
          {bottomRowData.map((s) => (
            <div
              key={s.title}
              className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <ServiceCard s={s} />
            </div>
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* PHẦN FOOTER */}
      {/* ======================================================== */}
      <footer className="bg-white border-t border-slate-200 mt-10 pt-10 pb-12 text-slate-700">
        <div className="container-page">
          {/* Khối thông tin pháp lý phía trên */}
          <div className="flex flex-col md:flex-row gap-6 items-start mb-12 pb-8 border-b border-slate-200">
            {/* Logo Viettel */}
            <div className="shrink-0 pt-1">
              <img
                src="src/assets/images/viettel-telecom.png"
                alt="Viettel Telecom"
                className="h-10 w-auto object-contain"
              />
            </div>

            {/* Nội dung pháp lý */}
            <div className="text-[15px] leading-[1.7]">
              <p className="font-bold text-slate-900 mb-1 text-[16px]">
                Website mua sắm online chính thức của Viettel Telecom.
              </p>
              <p>
                Cơ quan chủ quản: Tổng Công ty Viễn thông Viettel (Viettel
                Telecom) - Chi nhánh Tập đoàn Công nghiệp - Viễn thông Quân đội.
                Mã số doanh nghiệp: 0100109106-011 do Sở Kế hoạch và Đầu tư
                Thành phố Hà Nội cấp lần đầu ngày 18/07/2005, sửa đổi lần thứ 15
                ngày 18/12/2018. Chịu trách nhiệm nội dung: Ông Hoàng Trung
                Thành.
              </p>
            </div>
          </div>

          {/* Lưới 4 cột danh mục */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Cột 1: Sản phẩm dịch vụ */}
            <div>
              <h3 className="font-bold text-slate-900 mb-5 text-[17px]">
                Sản phẩm dịch vụ
              </h3>
              <ul className="space-y-4 text-[15px]">
                <li>
                  <a
                    href="https://viettel.vn/vx/di-dong/"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Dịch vụ Di động
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/internet-truyenhinh"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Internet - Truyền hình
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/vx/dien-thoai-thiet-bi"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Điện thoại - Thiết bị thông minh
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/di-dong/dich-vu-quoc-te"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Dịch vụ quốc tế
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/sme"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Dịch vụ KH SME
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/ung-dung-so"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Ứng dụng số
                  </a>
                </li>
              </ul>
            </div>

            {/* Cột 2: Tiện ích My Viettel */}
            <div>
              <h3 className="font-bold text-slate-900 mb-5 text-[17px]">
                Tiện ích My Viettel
              </h3>
              <ul className="space-y-4 text-[15px]">
                <li>
                  <a
                    href="https://viettel.vn/vx/thong-tin-tai-khoan"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Quản lý thông tin tài khoản
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/chuyentrasau"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Chuyển sang trả sau
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/doi-sim"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Đổi sim
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/lan-toa"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Lan tỏa dịch vụ
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/vx/cua-hang"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Tìm kiếm cửa hàng Viettel
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/chuan-hoa-thong-tin"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Chuẩn hóa thông tin
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/tra-cuu-thong-tin-thue-bao"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Tra cứu Nghị định 49
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/tra-cuu-ma-don-hang"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Đơn hàng của bạn
                  </a>
                </li>
              </ul>
            </div>

            {/* Cột 3: Tiện ích thanh toán & Viettel++ */}
            <div>
              <div className="mb-10">
                <h3 className="font-bold text-slate-900 mb-5 text-[17px]">
                  Tiện ích thanh toán
                </h3>
                <ul className="space-y-4 text-[15px]">
                  <li>
                    <a
                      href="https://viettel.vn/vx/pay"
                      className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                    >
                      Thanh toán cước/ Nạp tiền
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://viettel.vn/vx/tra-cuu-hoa-don-dien-tu"
                      className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                    >
                      Tra cứu Hóa đơn điện tử
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://viettel.vn/nap-the"
                      className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                    >
                      Nạp thẻ cào
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Cột 4: Điều khoản & Điều kiện */}
            <div>
              <h3 className="font-bold text-slate-900 mb-5 text-[17px]">
                Viettel++
              </h3>
              <ul className="space-y-4 text-[15px]">
                <li>
                  <a
                    href="https://viettel.vn/vx/viettelplus/gioi-thieu"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Giới thiệu Viettel++
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/viettelplus/trang-ca-nhan"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Thông tin hội viên
                  </a>
                </li>
                <li>
                  <a
                    href="https://viettel.vn/vx/viettelplus/uu-dai"
                    className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:text-viettel"
                  >
                    Ưu đãi chương trình
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
