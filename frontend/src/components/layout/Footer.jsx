import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import viettelLogo from "../../assets/images/Viettel_telecom_footer.png";
export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="text-2xl font-black text-white flex items-center">
            <img
              src={viettelLogo}
              alt="Viettel Telecom"
              className="h-14 w-auto object-contain"
            />
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Kết nối theo cách của bạn. Giải pháp viễn thông cho mọi gia đình và
            doanh nghiệp.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-white">Khám phá</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <Link to="/products">Sản phẩm</Link>
            <Link to="/services">Dịch vụ</Link>
            <Link to="/cart">Giỏ hàng</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-white">Hỗ trợ khách hàng</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <span>Hướng dẫn mua hàng</span>
            <span>Chính sách bảo mật</span>
            <span>Điều khoản sử dụng</span>
          </div>
        </div>
        <div id="contact">
          <h3 className="font-bold text-white">Liên hệ</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <span className="flex gap-2">
              <Phone size={17} /> 1800 8098
            </span>
            <span className="flex gap-2">
              <Mail size={17} /> hotro@viettel.example
            </span>
            <span className="flex gap-2">
              <MapPin size={17} /> Việt Nam
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Viettel Telecom demo. Website mẫu phục vụ
        mục đích học tập, không phải website chính thức.
      </div>
    </footer>
  );
}
