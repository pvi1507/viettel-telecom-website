import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  ShieldCheck,
  Clock,
  Smartphone,
  CheckCircle2,
  TrendingUp,
  PhoneCall,
  Award,
  Layers,
  Zap,
  BadgeCheck,
  ChevronDown,
  Users,
  Server,
  Rocket,
  Cpu,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DỮ LIỆU BẢNG GIÁ                                                    */
/* ------------------------------------------------------------------ */

// Combo đăng ký mới + gia hạn (CA + hóa đơn điện tử)
const comboNew = [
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

const comboRenew = [
  {
    title: "GÓI COMBO GIA HẠN CA 1 NĂM VÀ HÓA ĐƠN ĐIỆN TỬ",
    subtitle: "Gói combo gia hạn đồng thời Viettel CA 1 năm và Hóa đơn điện tử",
    rows: [
      { name: "Combo 300 hóa đơn gia hạn", discount: "-10%", old: "1,705,000đ", now: "1,529,000đ" },
      { name: "Combo 500 hóa đơn gia hạn", discount: "-10%", old: "1,859,000đ", now: "1,672,000đ" },
      { name: "Combo 1000 hóa đơn gia hạn", discount: "-10%", old: "2,189,000đ", now: "1,969,000đ" },
      { name: "Combo 2000 hóa đơn gia hạn", discount: "-10%", old: "2,651,000đ", now: "2,387,000đ" },
      { name: "Combo 3000 hóa đơn gia hạn", discount: "-10%", old: "3,212,000đ", now: "2,882,000đ" },
    ],
  },
  {
    title: "GÓI COMBO GIA HẠN CA 2 NĂM VÀ HÓA ĐƠN ĐIỆN TỬ",
    subtitle: "Gói combo gia hạn đồng thời Viettel CA 2 năm và Hóa đơn điện tử",
    rows: [
      { name: "Combo 300 hóa đơn gia hạn", discount: "-10%", old: "2,620,000đ", now: "2,354,000đ" },
      { name: "Combo 500 hóa đơn gia hạn", discount: "-10%", old: "2,774,000đ", now: "2,497,000đ" },
      { name: "Combo 1000 hóa đơn gia hạn", discount: "-10%", old: "3,104,000đ", now: "2,794,000đ" },
      { name: "Combo 2000 hóa đơn gia hạn", discount: "-10%", old: "3,566,000đ", now: "3,212,000đ" },
      { name: "Combo 3000 hóa đơn gia hạn", discount: "-10%", old: "4,127,000đ", now: "3,707,000đ" },
    ],
  },
  {
    title: "GÓI COMBO GIA HẠN CA 3 NĂM VÀ HÓA ĐƠN ĐIỆN TỬ",
    subtitle: "Gói combo gia hạn đồng thời Viettel CA 3 năm và Hóa đơn điện tử",
    rows: [
      { name: "Combo 300 hóa đơn gia hạn", discount: "-10%", old: "3,338,000đ", now: "3,003,000đ" },
      { name: "Combo 500 hóa đơn gia hạn", discount: "-10%", old: "3,492,000đ", now: "3,146,000đ" },
      { name: "Combo 1000 hóa đơn gia hạn", discount: "-10%", old: "3,822,000đ", now: "3,443,000đ" },
      { name: "Combo 2000 hóa đơn gia hạn", discount: "-10%", old: "4,284,000đ", now: "3,861,000đ" },
      { name: "Combo 3000 hóa đơn gia hạn", discount: "-10%", old: "4,845,000đ", now: "4,356,000đ" },
    ],
  },
];

// Gói hóa đơn điện tử lẻ
const invoicePacks = [
  { name: "Gói HD_300_TT78", price: "421.000đ", qty: "300 hóa đơn", desc: "Gói 300 hóa đơn điện tử" },
  { name: "Gói HD_500_TT78", price: "572.000đ", qty: "500 hóa đơn", desc: "Gói 500 hóa đơn điện tử" },
  { name: "Gói HD_1K_TT78", price: "896.000đ", qty: "1.000 hóa đơn", desc: "Gói 1000 hóa đơn điện tử" },
  { name: "Gói HD_2K_TT78", price: "1.350.000đ", qty: "2.000 hóa đơn", desc: "Gói 2000 hóa đơn điện tử" },
  { name: "Gói HD_5K_TT78", price: "2.883.000đ", qty: "5.000 hóa đơn", desc: "Gói 5000 hóa đơn điện tử" },
  { name: "Gói HD_10K_TT78", price: "4.773.000đ", qty: "10.000 hóa đơn", desc: "Gói 10.000 hóa đơn điện tử" },
];

export default function SInvoice() {
  const [priceTab, setPriceTab] = useState("new"); // new | renew | single
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans text-slate-800">
      {/* ============================================================ */}
      {/* 1. BANNER GIỚI THIỆU                                          */}
      {/* ============================================================ */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-y-1/2" />

        <div className="container-page relative z-10">

          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-red-500/20 text-red-400 font-semibold text-sm mb-4 border border-red-500/30">
                <BadgeCheck size={14} /> Hóa đơn điện tử từ 2016
              </span>
              <h1 className="text-4xl md:text-5xl font-black leading-tight mb-6">
                SInvoice <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
                  Hóa đơn điện tử thông minh
                </span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Sinvoice giúp doanh nghiệp khởi tạo, lập, gửi, nhận, quản lý hóa
                đơn bằng phương tiện điện tử, ký bằng chữ ký số và có giá trị pháp
                lý như hóa đơn giấy.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Dịch vụ cung cấp từ 2016, liên tục cải tiến đáp ứng yêu cầu sử
                dụng của khách hàng cũng như nghiệp vụ quản lý từ cơ quan Nhà nước.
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
      {/* 2. TẠI SAO CHỌN SINVOICE (4 lý do)                           */}
      {/* ============================================================ */}
      <section className="container-page py-16">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            Tại sao phải lựa chọn <span className="text-viettel">Sinvoice</span>?
          </h2>
          <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              icon: <Layers size={26} />,
              title: "Cơ hội sử dụng đồng bộ nhiều dịch vụ",
              desc: "Viettel là nhà cung cấp đa dịch vụ, doanh nghiệp có cơ hội dùng nhiều dịch vụ đồng bộ trên hạ tầng mạng lớn của Viettel, với giá ưu đãi (tin nhắn thương hiệu, email server, lưu trữ dữ liệu, kết nối...).",
            },
            {
              icon: <Server size={26} />,
              title: "Hạ tầng mạng lớn, bảo mật",
              desc: "Khả năng phát hành hàng triệu hóa đơn/ngày, hệ thống sử dụng công nghệ bảo mật nhiều lớp, an toàn tuyệt đối trong việc quản lý, lưu trữ hóa đơn.",
            },
            {
              icon: <Rocket size={26} />,
              title: "Triển khai nhanh, chất lượng",
              desc: "Khởi tạo tài khoản cho Doanh nghiệp ngay sau khi ký hợp đồng. Viettel có các Trung tâm CNTT trên khắp 63 tỉnh/TP, sẵn sàng triển khai, tích hợp khi có yêu cầu, hỗ trợ 24/7.",
            },
            {
              icon: <Cpu size={26} />,
              title: "Hệ thống SInvoice thông minh, linh hoạt",
              desc: "Khả năng mở rộng phù hợp với nhiều loại hóa đơn đặc thù; đáp ứng đa dạng loại hình doanh nghiệp từ nhỏ đến lớn. Tích hợp với đa dạng phần mềm kế toán, bán hàng, quản lý doanh nghiệp.",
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
      {/* 3. ƯU ĐIỂM VƯỢT TRỘI                                          */}
      {/* ============================================================ */}
      <section className="bg-slate-950 py-16 text-white">
        <div className="container-page">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
              Ưu điểm vượt trội
            </h2>
            <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <Clock size={28} />, title: "Tiết kiệm thời gian", desc: "Phát hành hàng nghìn hóa đơn chỉ trong vài phút." },
              { icon: <ShieldCheck size={28} />, title: "An toàn pháp lý", desc: "Tuân thủ Nghị định 123/2020/NĐ-CP và TT 78/2021/TT-BTC." },
              { icon: <TrendingUp size={28} />, title: "Giảm chi phí", desc: "Cắt giảm đến 80% chi phí in ấn và vận chuyển." },
              { icon: <Smartphone size={28} />, title: "Mọi lúc, mọi nơi", desc: "Tra cứu và quản lý hóa đơn trên điện thoại." },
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
      {/* 4. TÍNH NĂNG CHI TIẾT                                        */}
      {/* ============================================================ */}
      <section className="container-page py-16 bg-white rounded-3xl my-8 shadow-sm border border-slate-100">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-4">
            Tính năng vượt trội
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Đáp ứng mọi nhu cầu quản lý hóa đơn của doanh nghiệp từ cơ bản đến
            phức tạp.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "Ký số trực tiếp trên hóa đơn",
              desc: "Tích hợp chữ ký số Viettel CA, đảm bảo tính xác thực và toàn vẹn dữ liệu của từng hóa đơn phát hành.",
            },
            {
              title: "Kết nối Thuế (T-VAN)",
              desc: "Tự động truyền dữ liệu hóa đơn lên cơ quan thuế ngay khi phát hành, không cần thao tác thủ công.",
            },
            {
              title: "Tích hợp API hệ thống ERP",
              desc: "Dễ dàng kết nối với phần mềm kế toán (MISA, Fast, SAP...) giúp đồng bộ dữ liệu tự động.",
            },
            {
              title: "Quản lý tập trung",
              desc: "Quản lý hóa đơn của nhiều chi nhánh, nhiều mã số thuế trên cùng một giao diện duy nhất.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="flex gap-4 p-6 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-md transition border border-transparent hover:border-slate-100"
            >
              <CheckCircle2 className="text-viettel shrink-0" size={28} />
              <div>
                <h4 className="font-bold text-lg mb-2 text-slate-800">{f.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. BẢNG GIÁ – 3 TAB: Đăng ký mới | Gia hạn | Gói lẻ          */}
      {/* ============================================================ */}
      <section id="pricing" className="container-page py-16">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            Bảng giá
          </h2>
          <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 mt-4">
            Tiết kiệm tới <span className="text-viettel font-bold">10%</span> khi
            dùng combo dài hạn.
          </p>
        </div>

        {/* Tab */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {[
            { k: "new", label: "Đăng ký mới" },
            { k: "renew", label: "Gia hạn" },
            { k: "single", label: "Gói hóa đơn lẻ" },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setPriceTab(t.k)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition ${
                priceTab === t.k
                  ? "bg-viettel text-white shadow-lg shadow-red-500/30"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-viettel/40"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ---- TAB ĐĂNG KÝ MỚI / GIA HẠN: bảng combo ---- */}
        {(priceTab === "new" || priceTab === "renew") && (
          <div className="space-y-8">
            {(priceTab === "new" ? comboNew : comboRenew).map((combo, ci) => (
              <div
                key={ci}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm"
              >
                <div className="bg-viettel px-6 py-4">
                  <h3 className="text-white font-black text-sm md:text-base uppercase">
                    {combo.title}
                  </h3>
                  <p className="text-white/80 text-xs mt-1">{combo.subtitle}</p>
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
                              name={`combo-${priceTab}-${ci}`}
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
        )}

        {/* ---- TAB GÓI LẺ ---- */}
        {priceTab === "single" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {invoicePacks.map((pkg, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col hover:-translate-y-1 hover:shadow-xl hover:border-viettel/40 transition"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-400">
                    {pkg.name}
                  </span>
                  <span className="bg-red-50 text-viettel text-xs font-bold px-2 py-0.5 rounded-full">
                    {pkg.qty}
                  </span>
                </div>
                <h3 className="font-bold text-slate-800 mb-1">{pkg.desc}</h3>
                <div className="text-2xl font-black text-viettel mb-4">
                  {pkg.price}
                </div>
                <ul className="space-y-1.5 text-sm text-slate-500 mb-5 flex-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-green-600" /> Đối tượng: Doanh nghiệp
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-green-600" /> Thuế: Đã gồm
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-green-600" /> Số lượng: {pkg.qty}
                  </li>
                </ul>
                <button className="w-full bg-viettel hover:bg-red-700 text-white font-bold py-3 rounded-xl transition">
                  Chọn gói
                </button>
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-xs text-slate-400 mt-8">
          Giá đã bao gồm VAT. Liên hệ 1800 8009 để được tư vấn gói phù hợp.
        </p>
      </section>

      {/* ============================================================ */}
      {/* 6. FAQ                                                        */}
      {/* ============================================================ */}
      <section className="container-page pb-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 text-center mb-8">
            Câu hỏi thường gặp
          </h2>
          <div className="space-y-3">
            {[
              {
                q: "Hóa đơn điện tử Sinvoice có hợp pháp không?",
                a: "Có. SInvoice tuân thủ Nghị định 123/2020/NĐ-CP và Thông tư 78/2021/TT-BTC, được cơ quan thuế chấp nhận và có giá trị pháp lý như hóa đơn giấy.",
              },
              {
                q: "Sinvoice cung cấp từ khi nào?",
                a: "Dịch vụ cung cấp từ 2016, liên tục cải tiến đáp ứng yêu cầu sử dụng của khách hàng cũng như nghiệp vụ quản lý từ cơ quan Nhà nước.",
              },
              {
                q: "Tôi đang dùng phần mềm khác, có chuyển đổi được không?",
                a: "Hoàn toàn được. Đội ngũ SInvoice hỗ trợ chuyển đổi dữ liệu và cài đặt miễn phí.",
              },
              {
                q: "Có dùng thử trước khi mua không?",
                a: "Có. Bạn được dùng thử miễn phí 1 tháng và 100 hóa đơn đầu tiên.",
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
      <section id="contact" className="container-page pb-16">
        <div className="bg-slate-900 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-slate-800">
          <div className="p-10 md:w-1/2 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-viettel rounded-full mix-blend-screen filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
            <PhoneCall size={40} className="mb-6 text-red-500" />
            <h2 className="text-3xl font-black mb-4 text-white">
              Nhận tư vấn &amp; báo giá
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Đăng ký ngay để nhận ưu đãi dùng thử miễn phí 1 tháng và bảng báo giá
              chi tiết từ chuyên viên Viettel.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Miễn phí 100
                hóa đơn đầu tiên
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
                    Cần tích hợp với phần mềm bán hàng
                  </option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-viettel hover:bg-red-700 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-red-500/30 mt-4"
              >
                Đăng ký ngay
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}