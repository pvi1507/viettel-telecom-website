import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  ShieldCheck,
  Clock,
  Smartphone,
  CheckCircle2,
  PhoneCall,
  Award,
  MapPin,
  Zap,
  BadgeCheck,
  PenTool,
  Database,
  Send,
  Cloud,
  ChevronDown,
  TrendingUp, // ✅ ĐÃ THÊM – trước đó bị thiếu nên gây trắng trang
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DỮ LIỆU GÓI CƯỚC vContract                                          */
/* ------------------------------------------------------------------ */
const contractPlans = [
  { code: "vCont20", name: "Gói dùng thử 20 hợp đồng trong 30 ngày", qty: "20", price: "0đ", setup: "0đ", notarize: "0đ", highlight: true, badge: "Dùng thử" },
  { code: "VCONT_100", name: "Gói 100 hợp đồng kèm chứng thực", qty: "100", price: "1.913.000đ", setup: "1.000.000đ", notarize: "0đ" },
  { code: "VCONT_500", name: "Gói 500 hợp đồng kèm chứng thực", qty: "500", price: "5.345.000đ", setup: "1.000.000đ", notarize: "0đ" },
  { code: "VCONT_1000", name: "Gói 1.000 hợp đồng kèm chứng thực", qty: "1.000", price: "9.250.000đ", setup: "1.000.000đ", notarize: "0đ" },
  { code: "VCONT_5000", name: "Gói 5.000 hợp đồng kèm chứng thực", qty: "5.000", price: "38.400.000đ", setup: "1.000.000đ", notarize: "0đ" },
  { code: "VCONT_10K", name: "Gói 10.000 hợp đồng kèm chứng thực", qty: "10.000", price: "73.600.000đ", setup: "1.000.000đ", notarize: "0đ" },
  { code: "VCONT_100K", name: "Gói 100.000 hợp đồng kèm chứng thực", qty: "100.000", price: "705.000.000đ", setup: "1.000.000đ", notarize: "0đ" },
];

const steps = [
  { icon: <PenTool size={26} />, title: "Tạo lập", desc: "Tải lên hoặc soạn thảo hợp đồng, tài liệu." },
  { icon: <Send size={26} />, title: "Gửi duyệt", desc: "Gửi đối tác qua Email / SMS / Zalo." },
  { icon: <ShieldCheck size={26} />, title: "Ký số", desc: "Ký bằng Viettel CA, OTP, eKYC hoặc ký ảnh." },
  { icon: <Cloud size={26} />, title: "Lưu trữ", desc: "Lưu trữ an toàn trên Cloud, tra cứu dễ dàng." },
];

export default function Vcontract() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans text-slate-800">
      {/* 1. BANNER */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-y-1/2" />

        <div className="container-page max-w-6xl mx-auto px-4 relative z-10">

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-red-500/20 text-red-400 font-semibold text-sm mb-4 border border-red-500/30">
                <BadgeCheck size={14} /> Giải pháp Sao Khuê 2021
              </span>
              <h1 className="text-4xl md:text-5xl font-black leading-tight mb-5">
                vContract
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
                  Hợp đồng điện tử
                </span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-4">
                Hợp đồng điện tử Viettel (vContract) cho phép doanh nghiệp quản lý
                và ký số các loại hợp đồng, tài liệu với khách hàng, đối tác qua
                internet.
              </p>
              <p className="text-slate-400 text-sm mb-8">
                Đáp ứng quy định pháp luật, là giải pháp thay thế hợp đồng giấy hiệu
                quả, có giá trị pháp lý như ký kết truyền thống.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="bg-viettel hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-lg shadow-red-900/50">
                  Dùng thử miễn phí
                </a>
                <a href="tel:18008009" className="inline-flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white font-semibold py-3 px-6 rounded-xl transition">
                  <PhoneCall size={18} /> 1800 8009
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUY TRÌNH */}
      <section className="container-page max-w-6xl mx-auto px-4 py-16 -mt-8 relative z-10">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-center text-2xl font-black text-slate-900 mb-10">Quy trình ký kết 4 bước</h2>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {steps.map((s, i) => (
              <div key={i}>
                <div className="w-14 h-14 bg-red-50 text-viettel rounded-2xl flex items-center justify-center mx-auto mb-3">
                  {s.icon}
                </div>
                <h4 className="font-bold mb-1">{i + 1}. {s.title}</h4>
                <p className="text-slate-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ƯU ĐIỂM */}
      <section className="container-page max-w-6xl mx-auto px-4 pb-16">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">Ưu điểm vượt trội</h2>
          <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: <Smartphone size={24} />, title: "Miễn phí data di động", desc: "Miễn phí data khi truy cập ứng dụng vContract trên di động." },
            { icon: <Zap size={24} />, title: "Ưu đãi SMS Brandname & eKYC", desc: "Ưu đãi SMS Brandname và eKYC giá tốt nhất thị trường." },
            { icon: <TrendingUp size={24} />, title: "Ưu đãi combo đến 15%", desc: "Ưu đãi đến 15% cho gói combo vContract + Viettel-CA + Hóa đơn điện tử Viettel." },
            { icon: <Database size={24} />, title: "eKYC từ dữ liệu viễn thông", desc: "Kết nối cơ sở dữ liệu Viễn thông lớn nhất Việt Nam để định danh người dùng ký eKYC." },
            { icon: <MapPin size={24} />, title: "Hỗ trợ 63 Tỉnh/TP", desc: "Kênh bán, bộ máy hỗ trợ và chăm sóc khách hàng rộng khắp 63 Tỉnh/Thành phố." },
            { icon: <Award size={24} />, title: "Giải Sao Khuê 2021", desc: "Là giải pháp công nghệ thông tin đạt giải Sao Khuê 2021." },
          ].map((item, idx) => (
            <div key={idx} className="group bg-white p-6 rounded-2xl border border-slate-100 hover:border-viettel/30 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-viettel flex items-center justify-center mb-4 group-hover:bg-viettel group-hover:text-white transition">
                {item.icon}
              </div>
              <h3 className="font-bold text-slate-800 mb-1.5">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TÍNH NĂNG */}
      <section className="bg-slate-950 py-16 text-white">
        <div className="container-page max-w-6xl mx-auto px-4">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">Tính năng sản phẩm</h2>
            <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <PenTool size={28} />, title: "Khởi tạo, ký & tra cứu", desc: "Khởi tạo, ký và tra cứu hợp đồng/tài liệu; gửi nhận thông tin qua email/SMS." },
              { icon: <Cloud size={28} />, title: "Quản lý & lưu trữ", desc: "Quản lý và lưu trữ hợp đồng/tài liệu dễ dàng, khoa học." },
              { icon: <ShieldCheck size={28} />, title: "Đa dạng phương thức ký", desc: "Ký số (USB Token, Cloud CA, Mobile CA) / OTP / eKYC / ký ảnh." },
              { icon: <FileText size={28} />, title: "Áp dụng nhiều loại", desc: "Áp dụng cho nhiều loại thỏa thuận/chứng từ/hợp đồng khác nhau." },
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-viettel/60 transition text-center">
                <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-viettel/15 text-red-400 flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LÝ DO LỰA CHỌN */}
      <section className="container-page max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-2">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
              Lý do lựa chọn <span className="text-viettel">vContract</span>
            </h2>
            <p className="text-slate-500 mt-4 leading-relaxed">
              Không chỉ là công cụ ký số, vContract còn là giải pháp số hóa toàn bộ
              quy trình ký kết, giúp doanh nghiệp vận hành nhanh, an toàn và tiết kiệm chi phí.
            </p>
            <a href="#pricing" className="inline-flex items-center gap-2 mt-6 text-viettel font-semibold hover:gap-3 transition-all">
              Xem bảng giá <span>→</span>
            </a>
          </div>

          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
            {[
              { k: "90%", v: "Tiết kiệm thời gian ký kết", icon: <Clock size={20} /> },
              { k: "15%", v: "Ưu đãi combo dịch vụ", icon: <TrendingUp size={20} /> },
              { k: "63", v: "Tỉnh/TP hỗ trợ", icon: <MapPin size={20} /> },
              { k: "24/7", v: "Hỗ trợ kỹ thuật", icon: <PhoneCall size={20} /> },
            ].map((s, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:border-viettel/40 transition">
                <div className="text-viettel mb-2">{s.icon}</div>
                <div className="text-2xl font-black text-slate-900">{s.k}</div>
                <div className="text-sm text-slate-500">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BẢNG GIÁ */}
      <section id="pricing" className="container-page max-w-6xl mx-auto px-4 pb-16">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">Thông tin các gói cước</h2>
          <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 mt-4">Giá đã bao gồm VAT · Phí chứng thực: 0đ · Phí khởi tạo: 1.000.000đ</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {contractPlans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl border p-6 flex flex-col bg-white transition hover:-translate-y-1 hover:shadow-xl ${
                plan.highlight ? "border-viettel ring-1 ring-viettel/20" : "border-slate-200 hover:border-viettel/40"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-6 bg-viettel text-white text-[11px] font-bold px-3 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-400 uppercase">{plan.code}</span>
                <span className="bg-red-50 text-viettel text-xs font-bold px-2 py-0.5 rounded-full">{plan.qty} HĐ</span>
              </div>
              <h3 className="font-bold text-slate-800 mb-1 leading-snug">{plan.name}</h3>
              <div className="text-2xl font-black text-viettel mb-4">{plan.price}</div>
              <ul className="space-y-1.5 text-sm text-slate-500 mb-5 flex-1">
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-green-600" /> Số lượng: {plan.qty} HĐ</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-green-600" /> Phí gói: 0đ</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-green-600" /> Phí chứng thực: {plan.notarize}</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-green-600" /> Phí khởi tạo: {plan.setup}</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-green-600" /> Đã bao gồm VAT</li>
              </ul>
              <button className="w-full bg-viettel hover:bg-red-700 text-white font-bold py-3 rounded-xl transition">
                Chọn gói
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          Liên hệ 1800 8009 để được tư vấn gói phù hợp và ưu đãi combo dịch vụ.
        </p>
      </section>

      {/* 7. FAQ */}
      <section className="container-page max-w-6xl mx-auto px-4 pb-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 text-center mb-8">Câu hỏi thường gặp</h2>
          <div className="space-y-3">
            {[
              { q: "Hợp đồng điện tử vContract có giá trị pháp lý không?", a: "Có. vContract đáp ứng các quy định của pháp luật về giao dịch điện tử, có giá trị pháp lý như ký kết hợp đồng giấy theo phương thức truyền thống." },
              { q: "Có những phương thức ký nào?", a: "vContract hỗ trợ đa dạng phương thức ký: ký số (USB Token, Cloud CA, Mobile CA), OTP, eKYC và ký ảnh." },
              { q: "Có dùng thử trước khi mua không?", a: "Có. Gói vCont20 cho phép dùng thử 20 hợp đồng trong 30 ngày, hoàn toàn miễn phí." },
              { q: "Có ưu đãi khi dùng combo dịch vụ không?", a: "Có. vContract ưu đãi đến 15% cho gói combo vContract + Viettel-CA + Hóa đơn điện tử Viettel." },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {item.q}
                  <ChevronDown size={18} className={`transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-slate-500 leading-relaxed">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FORM */}
      <section id="contact" className="container-page max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-slate-900 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-slate-800">
          <div className="p-10 md:w-1/2 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-viettel rounded-full mix-blend-screen filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
            <PhoneCall size={40} className="mb-6 text-red-500" />
            <h2 className="text-3xl font-black mb-4 text-white">Trải nghiệm ký kết số</h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Để lại thông tin để được tư vấn và trải nghiệm thử nghiệm hệ thống vContract hoàn toàn miễn phí.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Dùng thử 20 hợp đồng trong 30 ngày
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Hỗ trợ cài đặt và chuyển đổi dữ liệu
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Hotline 1800 8009 hỗ trợ 24/7
              </div>
            </div>
          </div>

          <div className="p-10 md:w-1/2 bg-white">
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Đăng ký thành công! Chúng tôi sẽ liên hệ sớm.");
              }}
            >
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Tên doanh nghiệp / Cá nhân</label>
                <input type="text" required placeholder="Nhập tên của bạn" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-viettel focus:ring-2 focus:ring-red-100 transition" />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Số điện thoại</label>
                  <input type="tel" required placeholder="0912 345 678" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-viettel focus:ring-2 focus:ring-red-100 transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <input type="email" required placeholder="Email liên hệ" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-viettel focus:ring-2 focus:ring-red-100 transition" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Nhu cầu sử dụng</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-viettel focus:ring-2 focus:ring-red-100 transition bg-white">
                  <option value="moi">Mới bắt đầu số hóa hợp đồng</option>
                  <option value="chuyen-doi">Đang dùng giải pháp khác, muốn chuyển đổi</option>
                  <option value="tich-hop">Cần tích hợp với phần mềm quản lý</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-viettel hover:bg-red-700 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-red-500/30 mt-4">
                Gửi yêu cầu
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}