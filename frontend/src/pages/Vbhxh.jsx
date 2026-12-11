import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
  Clock,
  CheckCircle2,
  PhoneCall,
  Award,
  Layers,
  Users,
  Server,
  Rocket,
  FileText,
  BadgeCheck,
  Zap,
  ChevronDown,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DỮ LIỆU BẢNG GIÁ vBHXH                                              */
/* Gom nhóm: Cấp mới / Gia hạn, lọc theo số NLĐ + thời hạn             */
/* ------------------------------------------------------------------ */
const vbhxhPlans = [
  // ===== CẤP MỚI =====
  { type: "new", people: "10", duration: 18, price: "216.000đ", name: "Cấp mới vBHXH 18 tháng – gói 10 NLĐ", maxPeople: "Tối đa 10 người lao động" },
  { type: "new", people: "10", duration: 33, price: "345.000đ", name: "Cấp mới vBHXH 33 tháng – gói 10 NLĐ", maxPeople: "Tối đa 10 người lao động" },
  { type: "new", people: "10", duration: 48, price: "410.000đ", name: "Cấp mới vBHXH 48 tháng – gói 10 NLĐ", maxPeople: "Tối đa 10 người lao động" },

  { type: "new", people: "100", duration: 18, price: "540.000đ", name: "Cấp mới vBHXH 18 tháng – gói 100 NLĐ", maxPeople: "Tối đa 100 người lao động" },
  { type: "new", people: "100", duration: 33, price: "864.000đ", name: "Cấp mới vBHXH 33 tháng – gói 100 NLĐ", maxPeople: "Tối đa 100 người lao động" },
  { type: "new", people: "100", duration: 48, price: "1.026.000đ", name: "Cấp mới vBHXH 48 tháng – gói 100 NLĐ", maxPeople: "Tối đa 100 người lao động" },

  { type: "new", people: "1000", duration: 18, price: "864.000đ", name: "Cấp mới vBHXH 18 tháng – gói 1000 NLĐ", maxPeople: "Tối đa 1000 người lao động" },
  { type: "new", people: "1000", duration: 33, price: "1.382.000đ", name: "Cấp mới vBHXH 33 tháng – gói 1000 NLĐ", maxPeople: "Tối đa 1000 người lao động" },
  { type: "new", people: "1000", duration: 48, price: "1.641.000đ", name: "Cấp mới vBHXH 48 tháng – gói 1000 NLĐ", maxPeople: "Tối đa 1000 người lao động" },

  { type: "new", people: "unlimited", duration: 18, price: "1.188.000đ", name: "Cấp mới vBHXH 18 tháng – không giới hạn NLĐ", maxPeople: "Không giới hạn người lao động" },
  { type: "new", people: "unlimited", duration: 33, price: "1.900.000đ", name: "Cấp mới vBHXH 33 tháng – không giới hạn NLĐ", maxPeople: "Không giới hạn người lao động" },
  { type: "new", people: "unlimited", duration: 48, price: "2.248.000đ", name: "Cấp mới vBHXH 48 tháng – không giới hạn NLĐ", maxPeople: "Không giới hạn người lao động" },

  // ===== GIA HẠN =====
  { type: "renew", people: "10", duration: 18, price: "196.000đ", name: "Gia hạn vBHXH 18 tháng – gói 10 NLĐ", maxPeople: "Tối đa 10 người lao động" },
  { type: "renew", people: "10", duration: 33, price: "274.000đ", name: "Gia hạn vBHXH 33 tháng – gói 10 NLĐ", maxPeople: "Tối đa 10 người lao động" },
  { type: "renew", people: "10", duration: 48, price: "333.000đ", name: "Gia hạn vBHXH 48 tháng – gói 10 NLĐ", maxPeople: "Tối đa 10 người lao động" },

  { type: "renew", people: "100", duration: 18, price: "455.000đ", name: "Gia hạn vBHXH 18 tháng – gói 100 NLĐ", maxPeople: "Tối đa 100 người lao động" },
  { type: "renew", people: "100", duration: 33, price: "780.000đ", name: "Gia hạn vBHXH 33 tháng – gói 100 NLĐ", maxPeople: "Tối đa 100 người lao động" },
  { type: "renew", people: "100", duration: 48, price: "814.000đ", name: "Gia hạn vBHXH 48 tháng – gói 100 NLĐ", maxPeople: "Tối đa 100 người lao động" },

  { type: "renew", people: "1000", duration: 18, price: "756.000đ", name: "Gia hạn vBHXH 18 tháng – gói 1000 NLĐ", maxPeople: "Tối đa 1000 người lao động" },
  { type: "renew", people: "1000", duration: 33, price: "1.234.000đ", name: "Gia hạn vBHXH 33 tháng – gói 1000 NLĐ", maxPeople: "Tối đa 1000 người lao động" },
  { type: "renew", people: "1000", duration: 48, price: "1.392.000đ", name: "Gia hạn vBHXH 48 tháng – gói 1000 NLĐ", maxPeople: "Tối đa 1000 người lao động" },

  { type: "renew", people: "unlimited", duration: 18, price: "1.060.000đ", name: "Gia hạn vBHXH 18 tháng – không giới hạn NLĐ", maxPeople: "Không giới hạn người lao động" },
  { type: "renew", people: "unlimited", duration: 33, price: "1.718.000đ", name: "Gia hạn vBHXH 33 tháng – không giới hạn NLĐ", maxPeople: "Không giới hạn người lao động" },
  { type: "renew", people: "unlimited", duration: 48, price: "1.975.000đ", name: "Gia hạn vBHXH 48 tháng – không giới hạn NLĐ", maxPeople: "Không giới hạn người lao động" },
];

const trialPlan = {
  name: "Gói dùng thử vBHXH 1 tháng",
  price: "0đ",
  desc: "Dùng thử 1 tháng không giới hạn người lao động",
  specs: [
    "Phí hòa mạng: 0đ",
    "Phí lắp đặt: 0đ",
    "Loại khách hàng: Tổ chức",
    "Thời gian sử dụng: 1 tháng",
    "Thuế VAT: Không chịu VAT",
    "Số người lao động: Không giới hạn",
  ],
};

export default function Vbhxh() {
  const [priceType, setPriceType] = useState("new"); // new | renew
  const [peopleFilter, setPeopleFilter] = useState("all"); // all | 10 | 100 | 1000 | unlimited
  const [openFaq, setOpenFaq] = useState(null);

  const filteredPlans = vbhxhPlans.filter(
    (p) => p.type === priceType && (peopleFilter === "all" || p.people === peopleFilter)
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans text-slate-800">
      {/* ============================================================ */}
      {/* 1. BANNER                                                     */}
      {/* ============================================================ */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-y-1/2" />

        <div className="container-page max-w-6xl mx-auto px-4 relative z-10">

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-red-500/20 text-red-400 font-semibold text-sm mb-4 border border-red-500/30">
                <BadgeCheck size={14} /> Kê khai bảo hiểm điện tử
              </span>
              <h1 className="text-4xl md:text-5xl font-black leading-tight mb-5">
                vBHXH
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
                  Kê khai bảo hiểm điện tử
                </span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-4">
                vBHXH là dịch vụ kê khai bảo hiểm điện tử do Viettel cung cấp, giúp
                doanh nghiệp, đơn vị hành chính sự nghiệp và người sử dụng lao động
                quản lý hồ sơ BHXH điện tử, đáp ứng đầy đủ chuẩn định dạng dữ liệu
                theo yêu cầu của cơ quan BHXH Việt Nam.
              </p>
              <p className="text-slate-400 text-sm mb-8">
                Hỗ trợ ký số bằng chữ ký số công cộng hoặc chữ ký số Ban Cơ yếu,
                kết nối trực tiếp với cơ quan BHXH.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="bg-viettel hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-lg shadow-red-900/50"
                >
                  Dùng thử miễn phí
                </a>
                <a
                  href="tel:18008009"
                  className="inline-flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white font-semibold py-3 px-6 rounded-xl transition"
                >
                  <PhoneCall size={18} /> 1800 8009
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. TẠI SAO CHỌN vBHXH                                         */}
      {/* ============================================================ */}
      <section className="container-page max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            Tại sao phải lựa chọn <span className="text-viettel">vBHXH Viettel</span>?
          </h2>
          <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              icon: <Award size={26} />,
              title: "Thương hiệu viễn thông hàng đầu",
              desc: "Viettel là một trong những doanh nghiệp viễn thông có số lượng khách hàng lớn nhất trên thế giới, đồng thời là nhà cung cấp dịch vụ Chứng thực Chữ ký số hàng đầu Việt Nam.",
            },
            {
              icon: <ShieldCheck size={26} />,
              title: "Kết nối đa dạng chữ ký số",
              desc: "Kết nối với chữ ký số công cộng và chữ ký số của Ban Cơ yếu cấp phát để ký xác nhận nội dung thông tin trên tờ khai BHXH đã kê khai.",
            },
            {
              icon: <Layers size={26} />,
              title: "Hệ sinh thái dịch vụ đa dạng",
              desc: "Đáp ứng mọi nhu cầu của doanh nghiệp: hóa đơn điện tử, chữ ký số, tin nhắn thương hiệu, email server, lưu trữ dữ liệu...",
            },
            {
              icon: <Users size={26} />,
              title: "Hỗ trợ tại 63 Tỉnh/TP",
              desc: "Mạng lưới Trung tâm CNTT rộng khắp, sẵn sàng triển khai, tích hợp và hỗ trợ 24/7 khi có yêu cầu.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="group bg-white p-6 rounded-2xl border border-slate-100 hover:border-viettel/30 hover:shadow-lg transition-all duration-300 flex gap-4"
            >
              <div className="w-12 h-12 shrink-0 rounded-xl bg-red-50 text-viettel flex items-center justify-center group-hover:bg-viettel group-hover:text-white transition">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-1.5">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. TÍNH NĂNG SẢN PHẨM                                         */}
      {/* ============================================================ */}
      <section className="container-page max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">
              Tính năng sản phẩm
            </h2>
            <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Quản lý danh sách người lao động",
                desc: "Theo dõi danh sách lao động và quá trình tham gia BHXH của từng người lao động.",
              },
              {
                title: "Lập/kê khai hồ sơ BHXH",
                desc: "Lập và kê khai các loại hồ sơ BHXH theo đúng nghiệp vụ của cơ quan BHXH.",
              },
              {
                title: "Ký điện tử & nộp hồ sơ",
                desc: "Ký điện tử và nộp hồ sơ BHXH tới cơ quan BHXH nhanh chóng, chính xác.",
              },
              {
                title: "Tự động nhận kết quả duyệt",
                desc: "Tự động nhận kết quả duyệt hồ sơ từ cơ quan BHXH ngay khi có phản hồi.",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="flex gap-4 p-6 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-md transition border border-transparent hover:border-slate-100"
              >
                <CheckCircle2 className="text-viettel shrink-0" size={26} />
                <div>
                  <h4 className="font-bold text-lg mb-1.5 text-slate-800">{f.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. ƯU ĐIỂM VƯỢT TRỘI                                          */}
      {/* ============================================================ */}
      <section className="bg-slate-950 py-16 text-white">
        <div className="container-page max-w-6xl mx-auto px-4">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
              Ưu điểm vượt trội
            </h2>
            <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <Zap size={28} />, title: "Chuẩn xác 100%", desc: "Hệ thống tự động kiểm tra lỗi trước khi nộp hồ sơ lên cơ quan BHXH." },
              { icon: <ShieldCheck size={28} />, title: "Bảo mật cao", desc: "Dữ liệu được mã hóa theo tiêu chuẩn bảo mật của ngành BHXH Việt Nam." },
              { icon: <Clock size={28} />, title: "Tiết kiệm thời gian", desc: "Giảm 80% thời gian đi lại và xử lý thủ tục giấy tờ cho doanh nghiệp." },
              { icon: <Server size={28} />, title: "Kết nối ổn định", desc: "Hạ tầng Viettel đảm bảo kết nối liên tục với cổng BHXH điện tử." },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-viettel/60 transition text-center"
              >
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

      {/* ============================================================ */}
      {/* 5. BẢNG GIÁ – lọc theo Cấp mới/Gia hạn + số NLĐ              */}
      {/* ============================================================ */}
      <section id="pricing" className="container-page max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            Bảng giá / Chính sách
          </h2>
          <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 mt-4">
            Miễn phí hòa mạng &amp; lắp đặt · Không chịu VAT
          </p>
        </div>

        {/* Tab loại đăng ký */}
        <div className="flex justify-center gap-2 mb-4 flex-wrap">
          {[
            { k: "new", label: "Cấp mới" },
            { k: "renew", label: "Gia hạn" },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setPriceType(t.k)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition ${
                priceType === t.k
                  ? "bg-viettel text-white shadow-lg shadow-red-500/30"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-viettel/40"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Filter số người lao động */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {[
            { k: "all", label: "Tất cả" },
            { k: "10", label: "≤ 10 NLĐ" },
            { k: "100", label: "≤ 100 NLĐ" },
            { k: "1000", label: "≤ 1000 NLĐ" },
            { k: "unlimited", label: "Không giới hạn" },
          ].map((f) => (
            <button
              key={f.k}
              onClick={() => setPeopleFilter(f.k)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
                peopleFilter === f.k
                  ? "border-viettel text-viettel bg-red-50"
                  : "border-slate-200 text-slate-500 hover:border-slate-300"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPlans.map((plan, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col hover:-translate-y-1 hover:shadow-xl hover:border-viettel/40 transition"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-400 uppercase">
                  {plan.type === "new" ? "Cấp mới" : "Gia hạn"}
                </span>
                <span className="bg-red-50 text-viettel text-xs font-bold px-2 py-0.5 rounded-full">
                  {plan.duration} tháng
                </span>
              </div>
              <h3 className="font-bold text-slate-800 mb-1 leading-snug">{plan.name}</h3>
              <div className="text-2xl font-black text-viettel mb-4">{plan.price}</div>
              <ul className="space-y-1.5 text-sm text-slate-500 mb-5 flex-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-green-600" /> {plan.maxPeople}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-green-600" /> Phí hòa mạng: 0đ
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-green-600" /> Không chịu VAT
                </li>
              </ul>
              <button className="w-full bg-viettel hover:bg-red-700 text-white font-bold py-3 rounded-xl transition">
                Chọn gói
              </button>
            </div>
          ))}
        </div>

        {/* Gói dùng thử */}
        <div className="mt-10 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs font-bold mb-3">
              <BadgeCheck size={14} /> Dùng thử
            </div>
            <h3 className="text-2xl font-black mb-1">{trialPlan.name}</h3>
            <p className="text-white/80 text-sm">{trialPlan.desc}</p>
            <div className="flex flex-wrap gap-4 mt-4 text-xs text-white/80">
              {trialPlan.specs.slice(0, 3).map((s, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} /> {s}
                </span>
              ))}
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black mb-3">{trialPlan.price}</div>
            <a
              href="#contact"
              className="inline-block bg-white text-viettel font-bold py-3 px-8 rounded-xl hover:bg-slate-100 transition"
            >
              Dùng thử ngay
            </a>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          Giá đã bao gồm ưu đãi. Liên hệ 1800 8009 để được tư vấn gói phù hợp.
        </p>
      </section>

      {/* ============================================================ */}
      {/* 6. FAQ                                                        */}
      {/* ============================================================ */}
      <section className="container-page max-w-6xl mx-auto px-4 pb-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 text-center mb-8">
            Câu hỏi thường gặp
          </h2>
          <div className="space-y-3">
            {[
              {
                q: "vBHXH là gì?",
                a: "vBHXH là dịch vụ kê khai bảo hiểm điện tử do Viettel cung cấp, giúp doanh nghiệp, đơn vị hành chính sự nghiệp và người sử dụng lao động quản lý hồ sơ BHXH điện tử, đáp ứng chuẩn định dạng dữ liệu của cơ quan BHXH Việt Nam.",
              },
              {
                q: "vBHXH có dùng được chữ ký số không phải của Viettel không?",
                a: "Có. vBHXH kết nối với chữ ký số công cộng và chữ ký số của Ban Cơ yếu cấp phát để ký xác nhận nội dung tờ khai BHXH.",
              },
              {
                q: "Thời gian dùng thử là bao lâu?",
                a: "Bạn được dùng thử miễn phí 1 tháng, không giới hạn số người lao động.",
              },
              {
                q: "Có hỗ trợ triển khai tận nơi không?",
                a: "Có. Viettel có Trung tâm CNTT tại 63 tỉnh/TP, sẵn sàng triển khai, tích hợp và hỗ trợ 24/7.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {item.q}
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-slate-500 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. FORM ĐĂNG KÝ TƯ VẤN                                       */}
      {/* ============================================================ */}
      <section id="contact" className="container-page max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-slate-900 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-slate-800">
          <div className="p-10 md:w-1/2 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-viettel rounded-full mix-blend-screen filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
            <PhoneCall size={40} className="mb-6 text-red-500" />
            <h2 className="text-3xl font-black mb-4 text-white">
              Nhận tư vấn triển khai
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Để lại thông tin, chuyên viên Viettel sẽ liên hệ hỗ trợ cài đặt và đào
              tạo sử dụng phần mềm miễn phí.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Miễn phí 1 tháng
                dùng thử
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Hỗ trợ cài đặt
                và chuyển đổi dữ liệu
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Hotline 1800
                8009 hỗ trợ 24/7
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
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Tên doanh nghiệp / Cá nhân
                </label>
                <input
                  type="text"
                  required
                  placeholder="Nhập tên của bạn"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-viettel focus:ring-2 focus:ring-red-100 transition"
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0912 345 678"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-viettel focus:ring-2 focus:ring-red-100 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Email liên hệ"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-viettel focus:ring-2 focus:ring-red-100 transition"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Nhu cầu sử dụng
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-viettel focus:ring-2 focus:ring-red-100 transition bg-white">
                  <option value="moi">Mới thành lập doanh nghiệp</option>
                  <option value="chuyen-doi">
                    Đang dùng phần mềm khác, muốn chuyển đổi
                  </option>
                  <option value="tich-hop">
                    Cần tích hợp với phần mềm nhân sự / kế toán
                  </option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-viettel hover:bg-red-700 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-red-500/30 mt-4"
              >
                Gửi yêu cầu
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}