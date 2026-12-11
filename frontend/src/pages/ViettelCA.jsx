import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  Layers,
  MapPin,
  ShieldCheck,
  Lock,
  Zap,
  CheckCircle2,
  PhoneCall,
  ChevronDown,
  BadgeCheck,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* BẢNG GIÁ – đúng danh sách gói trên trang Viettel CA                 */
/* ------------------------------------------------------------------ */
const singlePlans = [
  {
    code: "CA1",
    price: "1.792.000đ",
    desc: "Cấp mới 1 năm Chữ ký số cho tổ chức kèm USB Token",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 12 tháng", "Thuế VAT: Đã gồm", "Thiết bị USB TOKEN: Có", "Loại đăng ký: Đăng ký mới"],
  },
  {
    code: "CA2",
    price: "2.691.000đ",
    desc: "Cấp mới 2 năm Chữ ký số cho tổ chức kèm USB Token",
    highlight: true,
    badge: "Tiết kiệm 15%",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 24 tháng", "Thuế VAT: Đã gồm", "Thiết bị USB TOKEN: Có", "Loại đăng ký: Đăng ký mới"],
  },
  {
    code: "CA3",
    price: "3.052.000đ",
    desc: "Cấp mới 3 năm Chữ ký số cho tổ chức kèm USB Token",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 36 tháng", "Thuế VAT: Đã gồm", "Thiết bị USB TOKEN: Có", "Loại đăng ký: Đăng ký mới"],
  },
  {
    code: "CA1_GH",
    price: "1.252.000đ",
    desc: "Gia hạn 1 năm Chữ ký số cho tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 12 tháng", "Thuế VAT: Đã gồm", "Thiết bị USB TOKEN: Không", "Loại đăng ký: Gia hạn"],
  },
  {
    code: "CA2_GH",
    price: "2.151.000đ",
    desc: "Gia hạn 2 năm Chữ ký số cho tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 24 tháng", "Thuế VAT: Đã gồm", "Thiết bị USB TOKEN: Không", "Loại đăng ký: Gia hạn"],
  },
  {
    code: "CA3_GH",
    price: "2.856.000đ",
    desc: "Gia hạn 3 năm Chữ ký số cho tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 36 tháng", "Thuế VAT: Đã gồm", "Thiết bị USB TOKEN: Không", "Loại đăng ký: Gia hạn"],
  },
  {
    code: "HSM1",
    price: "4.810.000đ",
    desc: "Cấp mới Chữ ký số HSM 1 năm dành cho khách hàng tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 12 tháng", "Thuế VAT: Đã gồm", "Thiết bị: Không", "Loại đăng ký: Đăng ký mới"],
  },
  {
    code: "HSM2",
    price: "9.081.000đ",
    desc: "Cấp mới Chữ ký số HSM 2 năm dành cho khách hàng tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 24 tháng", "Thuế VAT: Đã gồm", "Thiết bị: Không", "Loại đăng ký: Đăng ký mới"],
  },
  {
    code: "HSM3",
    price: "12.960.000đ",
    desc: "Cấp mới Chữ ký số HSM 3 năm dành cho khách hàng tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 36 tháng", "Thuế VAT: Đã gồm", "Thiết bị: Không", "Loại đăng ký: Đăng ký mới"],
  },
  {
    code: "MCA1",
    price: "588.000đ",
    desc: "Cấp mới Chữ ký số Mobile CA 1 năm cho tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 12 tháng", "Thuế VAT: Đã gồm", "Thiết bị: Giá cước chưa kèm phí SIM CA 99.000đ", "Loại đăng ký: Đăng ký mới"],
  },
  {
    code: "MCA2",
    price: "1.079.000đ",
    desc: "Cấp mới Chữ ký số Mobile CA 2 năm cho tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 24 tháng", "Thuế VAT: Đã gồm", "Thiết bị: Giá cước chưa kèm phí SIM CA 99.000đ", "Loại đăng ký: Đăng ký mới"],
  },
  {
    code: "MCA3",
    price: "1.569.000đ",
    desc: "Cấp mới Chữ ký số Mobile CA 3 năm cho tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 36 tháng", "Thuế VAT: Đã gồm", "Thiết bị: Giá cước chưa kèm phí SIM CA 99.000đ", "Loại đăng ký: Đăng ký mới"],
  },
  {
    code: "MCA1_GH",
    price: "529.000đ",
    desc: "Gia hạn Chữ ký số Mobile CA 1 năm cho tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 12 tháng", "Thuế VAT: Đã gồm", "Thiết bị: Không", "Loại đăng ký: Gia hạn"],
  },
  {
    code: "MCA2_GH",
    price: "971.000đ",
    desc: "Gia hạn Chữ ký số Mobile CA 2 năm cho tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 24 tháng", "Thuế VAT: Đã gồm", "Thiết bị: Không", "Loại đăng ký: Gia hạn"],
  },
  {
    code: "MCA3_GH",
    price: "1.412.000đ",
    desc: "Gia hạn Chữ ký số Mobile CA 3 năm cho tổ chức",
    specs: ["Phí hòa mạng: 0đ", "Phí lắp đặt: 0đ", "Thời gian sử dụng: 36 tháng", "Thuế VAT: Đã gồm", "Thiết bị: Không", "Loại đăng ký: Gia hạn"],
  },
];

/* Dịch vụ combo */
const combos = [
  {
    title: "GÓI COMBO CẤP MỚI CA 1 NĂM VÀ HÓA ĐƠN ĐIỆN TỬ",
    subtitle: "Gói combo cấp mới đồng thời Viettel CA 1 năm và Hóa đơn điện tử",
    rows: [
      { name: "Combo 300 hóa đơn đăng ký", discount: "-8%", old: "2,255,000đ", now: "2,079,000đ" },
      { name: "Combo 500 hóa đơn đăng ký", discount: "-8%", old: "2,409,000đ", now: "2,222,000đ" },
      { name: "Combo 1000 hóa đơn đăng ký", discount: "-8%", old: "2,739,000đ", now: "2,519,000đ" },
      { name: "Combo 2000 hóa đơn đăng ký", discount: "-8%", old: "3,201,000đ", now: "2,937,000đ" },
      { name: "Combo 3000 hóa đơn đăng ký", discount: "-9%", old: "3,762,000đ", now: "3,432,000đ" },
    ],
  },
  {
    title: "GÓI COMBO CẤP MỚI CA 2 NĂM VÀ HÓA ĐƠN ĐIỆN TỬ",
    subtitle: "Gói combo cấp mới đồng thời Viettel CA 2 năm và Hóa đơn điện tử",
    rows: [
      { name: "Combo 300 hóa đơn đăng ký", discount: "-8%", old: "3,170,000đ", now: "2,904,000đ" },
      { name: "Combo 500 hóa đơn đăng ký", discount: "-8%", old: "3,324,000đ", now: "3,047,000đ" },
      { name: "Combo 1000 hóa đơn đăng ký", discount: "-8%", old: "3,654,000đ", now: "3,344,000đ" },
      { name: "Combo 2000 hóa đơn đăng ký", discount: "-9%", old: "4,116,000đ", now: "3,762,000đ" },
      { name: "Combo 3000 hóa đơn đăng ký", discount: "-9%", old: "4,677,000đ", now: "4,257,000đ" },
    ],
  },
  {
    title: "GÓI COMBO CẤP MỚI CA 3 NĂM VÀ HÓA ĐƠN ĐIỆN TỬ",
    subtitle: "Gói combo cấp mới đồng thời Viettel CA 3 năm và Hóa đơn điện tử",
    rows: [
      { name: "Combo 300 hóa đơn đăng ký", discount: "-10%", old: "3,538,000đ", now: "3,179,000đ" },
      { name: "Combo 500 hóa đơn đăng ký", discount: "-10%", old: "3,692,000đ", now: "3,322,000đ" },
      { name: "Combo 1000 hóa đơn đăng ký", discount: "-10%", old: "4,022,000đ", now: "3,619,000đ" },
      { name: "Combo 2000 hóa đơn đăng ký", discount: "-10%", old: "4,484,000đ", now: "4,037,000đ" },
      { name: "Combo 3000 hóa đơn đăng ký", discount: "-10%", old: "5,045,000đ", now: "4,532,000đ" },
    ],
  },
];

export default function ViettelCA() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans text-slate-800">
      {/* ============================================================ */}
      {/* 1. BANNER – NỀN TỐI ĐỒNG BỘ VỚI CÁC TRANG KHÁC              */}
      {/* ============================================================ */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-y-1/2" />

        <div className="container-page relative z-10">

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-red-500/20 text-red-400 font-semibold text-sm mb-4 border border-red-500/30">
                <BadgeCheck size={14} /> Giải pháp Chữ ký số
              </span>
              <h1 className="text-4xl md:text-5xl font-black leading-tight mb-5">
                Chữ ký số Viettel CA
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
                  Chứng thư số Viettel
                </span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-4">
                Viettel CA - Chữ ký số Viettel (hay còn gọi là Chứng thư số Viettel)
                là dịch vụ giải pháp hiện đại an toàn và bảo mật, toàn bộ thông tin
                dữ liệu được xử lý mã hóa và đảm bảo tính đầy đủ của doanh nghiệp.
              </p>
              <p className="text-slate-400 text-sm mb-8">
                Chữ ký số dùng để ký số hóa điện tử thay cho chữ ký tay thông
                thường trên các loại văn bản hoặc tài liệu số thông qua mạng
                Internet.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#pricing"
                  className="bg-viettel hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-lg shadow-red-900/50"
                >
                  Xem bảng giá
                </a>
                <a
                  href="tel:18008009"
                  className="inline-flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white font-semibold py-3 px-6 rounded-xl transition"
                >
                  <PhoneCall size={18} /> 1800 8009
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-10 max-w-md">
                {[
                  { k: "63", v: "Tỉnh/TP hỗ trợ" },
                  { k: "100%", v: "Hợp pháp lý" },
                  { k: "24/7", v: "Hỗ trợ kỹ thuật" },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-black">{s.k}</div>
                    <div className="text-[11px] text-white/70 uppercase tracking-wide leading-tight">
                      {s.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. TẠI SAO CHỌN VIETTEL CA                                    */}
      {/* ============================================================ */}
      <section className="container-page py-16">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            Tại sao phải lựa chọn <span className="text-viettel">Viettel CA</span>?
          </h2>
          <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Award size={28} />,
              title: "Thương hiệu uy tín",
              desc: "Sự lựa chọn hàng đầu của các doanh nghiệp, tổ chức. Tự hào là nhà cung cấp dịch vụ Chứng thực Chữ ký số hàng đầu Việt Nam.",
            },
            {
              icon: <Layers size={28} />,
              title: "Hệ sinh thái đa dạng",
              desc: "Hệ sinh thái các sản phẩm dịch vụ đa dạng đáp ứng mọi nhu cầu của Doanh nghiệp.",
            },
            {
              icon: <MapPin size={28} />,
              title: "Hỗ trợ 63 Tỉnh/TP",
              desc: "Mạng lưới hỗ trợ rộng khắp toàn quốc, sẵn sàng phục vụ mọi lúc.",
            },
            {
              icon: <ShieldCheck size={28} />,
              title: "Bảo mật cao cấp",
              desc: "Hệ thống nhiều lớp bảo mật cao cấp, đảm bảo an toàn tuyệt đối cho dữ liệu.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="group bg-white p-6 rounded-2xl border border-slate-100 hover:border-viettel/30 shadow-sm hover:shadow-lg transition-all duration-300 text-center"
            >
              <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-red-50 text-viettel flex items-center justify-center group-hover:bg-viettel group-hover:text-white transition">
                {item.icon}
              </div>
              <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. TÍNH NĂNG SẢN PHẨM                                        */}
      {/* ============================================================ */}
      <section className="bg-white py-16 border-y border-slate-100">
        <div className="container-page">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
              Tính năng sản phẩm
            </h2>
            <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: <ShieldCheck size={28} />,
                title: "Có tính pháp lý",
                desc: "Công nghệ duy nhất có tính pháp lý, được pháp luật công nhận. Luật Giao dịch điện tử 2005 51/2005/QH11 và Nghị định 130/2018/NĐ-CP.",
              },
              {
                icon: <Lock size={28} />,
                title: "Tiêu chuẩn quốc tế",
                desc: "Đạt tiêu chuẩn quốc tế về bảo mật. Áp dụng công nghệ mới nhất, phát triển bởi đội ngũ kỹ sư CNTT giỏi nhất.",
              },
              {
                icon: <Zap size={28} />,
                title: "Hỗ trợ nhiều giao dịch",
                desc: "Tích hợp vào nhiều dịch vụ, giao dịch điện tử: Kê khai thuế điện tử, Hải quan điện tử, Hóa đơn điện tử, BHXH điện tử...",
              },
              {
                icon: <CheckCircle2 size={28} />,
                title: "An toàn tuyệt đối",
                desc: "Giao dịch điện tử được đảm bảo an toàn tuyệt đối, thực hiện nhanh chóng.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 text-viettel flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. ƯU ĐIỂM VƯỢT TRỘI                                          */}
      {/* ============================================================ */}
      <section className="container-page py-16">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            Ưu điểm vượt trội
          </h2>
          <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { k: "15%", v: "Tiết kiệm chi phí", icon: <Zap size={20} /> },
            { k: "63", v: "Tỉnh/TP hỗ trợ", icon: <MapPin size={20} /> },
            { k: "24/7", v: "Hỗ trợ kỹ thuật", icon: <PhoneCall size={20} /> },
            { k: "100%", v: "Hợp pháp lý", icon: <ShieldCheck size={20} /> },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 border border-slate-100 hover:border-viettel/40 transition text-center shadow-sm"
            >
              <div className="text-viettel mb-2 flex justify-center">{s.icon}</div>
              <div className="text-2xl font-black text-slate-900">{s.k}</div>
              <div className="text-sm text-slate-500">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. BẢNG GIÁ / CHÍNH SÁCH                                      */}
      {/* ============================================================ */}
      <section id="pricing" className="bg-white py-16 border-y border-slate-100">
        <div className="container-page">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
              Bảng giá / Chính sách
            </h2>
            <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
            <p className="text-slate-500 mt-4">
              Tiết kiệm tới <span className="text-viettel font-bold">15%</span> khi
              đăng ký gói dài hạn.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {singlePlans.map((plan, idx) => (
              <div
                key={idx}
                className={`relative rounded-2xl border p-6 flex flex-col bg-white transition hover:-translate-y-1 hover:shadow-xl ${
                  plan.highlight
                    ? "border-viettel ring-1 ring-viettel/20"
                    : "border-slate-200 hover:border-viettel/40"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 right-5 bg-viettel text-white text-[11px] font-bold px-3 py-1 rounded-full">
                    {plan.badge}
                  </span>
                )}
                <h3 className="font-black text-lg text-slate-900 uppercase mb-1">
                  Gói {plan.code}
                </h3>
                <div className="text-2xl font-black text-viettel mb-3">
                  {plan.price}
                </div>
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                  {plan.desc}
                </p>
                <ul className="space-y-2 mb-6 flex-1">
                  {plan.specs.map((s, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-green-600 mt-0.5 shrink-0"
                      />
                      {s}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-viettel hover:bg-red-700 text-white font-bold py-3 rounded-xl transition">
                  Chọn gói
                </button>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-slate-400 mt-8">
            Giá đã bao gồm VAT. Liên hệ 1800 8009 để được tư vấn gói phù hợp.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. DỊCH VỤ COMBO                                             */}
      {/* ============================================================ */}
      <section className="container-page py-16">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            Dịch vụ combo
          </h2>
          <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 mt-4">
            Kết hợp Viettel CA và Hóa đơn điện tử – tiết kiệm chi phí tối đa.
          </p>
        </div>

        <div className="space-y-10">
          {combos.map((combo, ci) => (
            <div
              key={ci}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm"
            >
              <div className="bg-slate-950 px-6 py-4">
                <h3 className="text-white font-black text-sm md:text-base uppercase">
                  {combo.title}
                </h3>
                <p className="text-slate-400 text-xs mt-1">{combo.subtitle}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-left">
                      <th className="px-5 py-3 font-semibold w-10">Chọn</th>
                      <th className="px-5 py-3 font-semibold">Tên gói</th>
                      <th className="px-5 py-3 font-semibold text-center w-24">
                        Ưu đãi
                      </th>
                      <th className="px-5 py-3 font-semibold text-right">
                        Đơn giá
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {combo.rows.map((row, ri) => (
                      <tr
                        key={ri}
                        className="border-t border-slate-100 hover:bg-red-50/40 transition"
                      >
                        <td className="px-5 py-3">
                          <input
                            type="radio"
                            name={`combo-${ci}`}
                            className="accent-viettel w-4 h-4"
                          />
                        </td>
                        <td className="px-5 py-3 font-medium text-slate-700">
                          {row.name}
                        </td>
                        <td className="px-5 py-3 text-center">
                          <span className="inline-block bg-red-100 text-viettel text-xs font-bold px-2 py-0.5 rounded">
                            {row.discount}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right whitespace-nowrap">
                          <span className="text-slate-400 line-through text-xs mr-2">
                            {row.old}
                          </span>
                          <span className="font-bold text-viettel">
                            {row.now}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. FAQ                                                        */}
      {/* ============================================================ */}
      <section className="container-page pb-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 text-center mb-8">
            Câu hỏi thường gặp
          </h2>
          <div className="space-y-3">
            {[
              {
                q: "Chữ ký số Viettel CA là gì?",
                a: "Viettel CA - Chữ ký số Viettel (hay Chứng thư số Viettel) là dịch vụ giải pháp hiện đại an toàn và bảo mật, toàn bộ thông tin dữ liệu được xử lý mã hóa và đảm bảo tính đầy đủ của doanh nghiệp. Chữ ký số dùng để ký số hóa điện tử thay cho chữ ký tay thông thường.",
              },
              {
                q: "Chữ ký số Viettel CA có giá trị pháp lý không?",
                a: "Có. Viettel CA tuân thủ Luật Giao dịch điện tử 2005 (51/2005/QH11) và Nghị định 130/2018/NĐ-CP, được pháp luật công nhận.",
              },
              {
                q: "Có những loại chữ ký số nào?",
                a: "Viettel CA cung cấp đa dạng loại: USB Token (CA1-CA3), HSM (HSM1-HSM3), Mobile CA (MCA1-MCA3) cùng các gói gia hạn tương ứng.",
              },
              {
                q: "Có ưu đãi khi dùng combo không?",
                a: "Có. Khi dùng combo Viettel CA + Hóa đơn điện tử, doanh nghiệp được ưu đãi lên đến 10% tùy gói.",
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
      {/* 8. FORM LIÊN HỆ – NỀN TỐI ĐỒNG BỘ                             */}
      {/* ============================================================ */}
      <section id="contact" className="container-page pb-16">
        <div className="bg-slate-900 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-slate-800">
          <div className="p-10 md:w-1/2 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-viettel rounded-full mix-blend-screen filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
            <PhoneCall size={40} className="mb-6 text-red-500" />
            <h2 className="text-3xl font-black mb-4 text-white">
              Liên hệ tư vấn
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Đăng ký ngay để nhận tư vấn và báo giá chi tiết từ chuyên viên Viettel.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Hotline 1800
                8009 hỗ trợ 24/7
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Hỗ trợ tại 63
                Tỉnh/TP
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Tư vấn miễn phí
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
                  <option value="moi">Mới đăng ký chữ ký số</option>
                  <option value="gia-han">Gia hạn chữ ký số</option>
                  <option value="combo">Combo CA + Hóa đơn điện tử</option>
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