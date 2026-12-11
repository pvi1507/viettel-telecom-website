import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
  PhoneCall,
  CheckCircle2,
  Zap,
  TrendingUp,
  Award,
  Layers,
  MapPin,
  Smartphone,
  Wifi,
  Phone,
  FileText,
  CreditCard,
  ChevronDown,
  BadgeCheck,
  Building2,
  Briefcase,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DỮ LIỆU GIẢI PHÁP CNTT (chữ ký số + combo)                          */
/* ------------------------------------------------------------------ */
const caPlans = {
  toChuc: [
    { code: "CA1", desc: "Cấp mới 1 năm Chữ ký số cho tổ chức kèm USB Token", price: "1.792.000đ" },
    { code: "CA2", desc: "Cấp mới 2 năm Chữ ký số cho tổ chức kèm USB Token", price: "2.691.000đ" },
    { code: "CA3", desc: "Cấp mới 3 năm Chữ ký số cho tổ chức kèm USB Token", price: "3.052.000đ" },
    { code: "CA1_GH", desc: "Gia hạn 1 năm Chữ ký số cho tổ chức", price: "1.252.000đ" },
    { code: "CA2_GH", desc: "Gia hạn 2 năm Chữ ký số cho tổ chức", price: "2.151.000đ" },
    { code: "CA3_GH", desc: "Gia hạn 3 năm Chữ ký số cho tổ chức", price: "2.856.000đ" },
    { code: "HSM1", desc: "Cấp mới Chữ ký số HSM 1 năm dành cho khách hàng tổ chức", price: "4.810.000đ" },
    { code: "HSM2", desc: "Cấp mới Chữ ký số HSM 2 năm dành cho khách hàng tổ chức", price: "9.081.000đ" },
    { code: "HSM3", desc: "Cấp mới Chữ ký số HSM 3 năm dành cho khách hàng tổ chức", price: "12.960.000đ" },
    { code: "MCA1", desc: "Cấp mới Chữ ký số Mobile CA 1 năm cho tổ chức", price: "588.000đ" },
    { code: "MCA2", desc: "Cấp mới Chữ ký số Mobile CA 2 năm cho tổ chức", price: "1.079.000đ" },
    { code: "MCA3", desc: "Cấp mới Chữ ký số Mobile CA 3 năm cho tổ chức", price: "1.569.000đ" },
    { code: "MCA1_GH", desc: "Gia hạn Chữ ký số Mobile CA 1 năm cho tổ chức", price: "529.000đ" },
    { code: "MCA2_GH", desc: "Gia hạn Chữ ký số Mobile CA 2 năm cho tổ chức", price: "971.000đ" },
    { code: "MCA3_GH", desc: "Gia hạn Chữ ký số Mobile CA 3 năm cho tổ chức", price: "1.412.000đ" },
  ],
  caNhan: [
    { code: "CACN1", desc: "Cấp mới Chữ ký số USB TOKEN 1 năm dành cho cá nhân", price: "486.000đ" },
    { code: "CACN2", desc: "Cấp mới Chữ ký số USB TOKEN 2 năm dành cho cá nhân", price: "826.000đ" },
    { code: "CACN3", desc: "Cấp mới Chữ ký số USB TOKEN 3 năm dành cho cá nhân", price: "1.166.000đ" },
    { code: "CACN1_GH", desc: "Gia hạn Chữ ký số 1 năm dành cho cá nhân", price: "486.000đ" },
    { code: "CACN2_GH", desc: "Gia hạn Chữ ký số 2 năm dành cho cá nhân", price: "826.000đ" },
    { code: "CACN3_GH", desc: "Gia hạn Chữ ký số 3 năm dành cho cá nhân", price: "1.166.000đ" },
    { code: "HSM_CN1", desc: "Cấp mới Chữ ký số HSM 1 năm dành cho cá nhân", price: "486.000đ" },
    { code: "HSM_CN2", desc: "Cấp mới Chữ ký số HSM 2 năm dành cho cá nhân", price: "826.000đ" },
    { code: "HSM_CN3", desc: "Cấp mới Chữ ký số HSM 3 năm dành cho cá nhân", price: "1.166.000đ" },
    { code: "MCA_CN1", desc: "Cấp mới Chữ ký số Mobile CA 1 năm cho cá nhân", price: "391.000đ" },
    { code: "MCA_CN2", desc: "Cấp mới Chữ ký số Mobile CA 2 năm cho cá nhân", price: "686.000đ" },
    { code: "MCA_CN3", desc: "Cấp mới Chữ ký số Mobile CA 3 năm cho cá nhân", price: "980.000đ" },
    { code: "MCA_CN1GH", desc: "Gia hạn Chữ ký số Mobile CA 1 năm cho cá nhân", price: "352.000đ" },
    { code: "MCA_CN2GH", desc: "Gia hạn Chữ ký số Mobile CA 2 năm cho cá nhân", price: "617.000đ" },
    { code: "MCA_CN3GH", desc: "Gia hạn Chữ ký số Mobile CA 3 năm cho cá nhân", price: "882.000đ" },
  ],
};

const comboPlans = [
  // Combo CA + sInvoice
  { group: "sInvoice", code: "CA 1 năm + 300 HĐĐT", desc: "Cấp mới Chứng thư số 1 năm kèm USB Token combo 300 HĐĐT", old: "2.255.000đ", now: "2.079.000đ", discount: "-8%" },
  { group: "sInvoice", code: "CA 1 năm + 500 HĐĐT", desc: "Cấp mới Chứng thư số 1 năm kèm USB Token combo 500 HĐĐT", old: "2.409.000đ", now: "2.222.000đ", discount: "-8%" },
  { group: "sInvoice", code: "CA 1 năm + 1000 HĐĐT", desc: "Cấp mới Chứng thư số 1 năm kèm USB Token combo 1000 HĐĐT", old: "2.739.000đ", now: "2.519.000đ", discount: "-8%" },
  { group: "sInvoice", code: "CA 1 năm + 2000 HĐĐT", desc: "Cấp mới Chứng thư số 1 năm kèm USB Token combo 2000 HĐĐT", old: "3.201.000đ", now: "2.937.000đ", discount: "-8%" },
  { group: "sInvoice", code: "CA 1 năm + 3000 HĐĐT", desc: "Cấp mới Chứng thư số 1 năm kèm USB Token combo 3000 HĐĐT", old: "3.762.000đ", now: "3.432.000đ", discount: "-9%" },
  // Combo CA + BHXH
  { group: "bhxh", code: "CA 18 tháng + vBHXH 10 NLĐ", desc: "Cấp mới Chứng thư số 18 tháng kèm USB Token combo vBHXH 10 NLĐ", old: "2.038.300đ", now: "1.870.000đ", discount: "-9%" },
  { group: "bhxh", code: "CA 33 tháng + vBHXH 10 NLĐ", desc: "Cấp mới Chứng thư số 33 tháng kèm USB Token combo vBHXH 10 NLĐ", old: "2.975.700đ", now: "2.730.000đ", discount: "-9%" },
  { group: "bhxh", code: "CA 18 tháng + vBHXH 100 NLĐ", desc: "Cấp mới Chứng thư số 18 tháng kèm USB Token combo vBHXH 100 NLĐ", old: "2.347.400đ", now: "2.134.000đ", discount: "-10%" },
  { group: "bhxh", code: "CA 33 tháng + vBHXH 100 NLĐ", desc: "Cấp mới Chứng thư số 33 tháng kèm USB Token combo vBHXH 100 NLĐ", old: "3.569.500đ", now: "3.245.000đ", discount: "-10%" },
  { group: "bhxh", code: "CA 48 tháng + vBHXH 10 NLĐ", desc: "Cấp mới Chứng thư số 48 tháng kèm USB Token combo vBHXH 10 NLĐ", old: "3.480.400đ", now: "3.080.000đ", discount: "-13%" },
  { group: "bhxh", code: "CA 48 tháng + vBHXH 100 NLĐ", desc: "Cấp mới Chứng thư số 48 tháng kèm USB Token combo vBHXH 100 NLĐ", old: "4.069.800đ", now: "3.570.000đ", discount: "-14%" },
  { group: "bhxh", code: "CA 18 tháng + vBHXH 1000 NLĐ", desc: "Cấp mới Chứng thư số 18 tháng kèm USB Token combo vBHXH 1000 NLĐ", old: "2.684.000đ", now: "2.440.000đ", discount: "-10%" },
  { group: "bhxh", code: "CA 18 tháng + vBHXH MAX NLĐ", desc: "Cấp mới Chứng thư số 18 tháng kèm USB Token combo vBHXH MAX NLĐ", old: "2.997.500đ", now: "2.750.000đ", discount: "-9%" },
];

/* ------------------------------------------------------------------ */
/* DỮ LIỆU GIẢI PHÁP VIỄN THÔNG (thoại)                                */
/* ------------------------------------------------------------------ */
const telecomPlans = [
  { code: "LM1", desc: "Dùng bao nhiêu, trả bấy nhiêu", price: "0đ" },
  { code: "LM2", desc: "1.000 phút gọi nội mạng/tháng", price: "540.000đ" },
  { code: "LM3", desc: "2.000 phút gọi nội mạng/tháng", price: "1.080.000đ" },
  { code: "LM4", desc: "5.000 phút gọi nội mạng/tháng", price: "2.700.000đ" },
  { code: "LM5", desc: "10.000 phút gọi nội mạng/tháng", price: "5.300.000đ" },
  { code: "LM6", desc: "20.000 phút gọi nội mạng/tháng", price: "10.600.000đ" },
  { code: "LM7", desc: "50.000 phút gọi nội mạng/tháng", price: "26.000.000đ" },
  { code: "LM8", desc: "100.000 phút gọi nội mạng/tháng", price: "50.000.000đ" },
  { code: "LM9", desc: "300.000 phút gọi nội mạng/tháng", price: "135.000.000đ" },
  { code: "LM10", desc: "1.000.000 phút gọi nội mạng/tháng", price: "410.000.000đ" },
  { code: "LM11", desc: "3.000.000 phút gọi nội mạng/tháng", price: "1.110.000.000đ" },
  { code: "LM12", desc: "5.000.000 phút gọi nội mạng/tháng", price: "1.600.000.000đ" },
];

export default function Combo() {
  const [mainTab, setMainTab] = useState("cntt"); // cntt | vien-thong
  const [caTab, setCaTab] = useState("toChuc"); // toChuc | caNhan
  const [comboTab, setComboTab] = useState("sInvoice"); // sInvoice | bhxh
  const [openFaq, setOpenFaq] = useState(null);

  const filteredCombo = comboPlans.filter((c) => c.group === comboTab);

  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans text-slate-800">
      {/* ============================================================ */}
      {/* 1. BANNER                                                     */}
      {/* ============================================================ */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-y-1/2" />

        <div className="container-page relative z-10">

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-red-500/20 text-red-400 font-semibold text-sm mb-4 border border-red-500/30">
                <BadgeCheck size={14} /> Giải pháp số cho doanh nghiệp
              </span>
              <h1 className="text-4xl md:text-5xl font-black leading-tight mb-5">
                Giải pháp SME
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
                  CNTT & Viễn thông
                </span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-4">
                Tổng hợp giải pháp số dành cho doanh nghiệp: chữ ký số, hóa đơn
                điện tử, kê khai BHXH, combo dịch vụ và các gói viễn thông (thoại,
                data) với mức giá ưu đãi.
              </p>
              <p className="text-slate-400 text-sm mb-8">
                Tiết kiệm đến 15% khi dùng combo · Hỗ trợ 63 tỉnh/TP · Triển khai
                nhanh trong 24h.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="bg-viettel hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-lg shadow-red-900/50"
                >
                  Nhận tư vấn miễn phí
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
      {/* 2. ƯU ĐIỂM                                                  */}
      {/* ============================================================ */}
      <section className="container-page py-16">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            Ưu điểm khi chọn Viettel
          </h2>
          <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: <Layers size={26} />, title: "Hệ sinh thái đa dạng", desc: "Chữ ký số, HĐĐT, BHXH, hợp đồng điện tử, viễn thông — một nhà cung cấp." },
            { icon: <TrendingUp size={26} />, title: "Tiết kiệm đến 15%", desc: "Ưu đãi combo dịch vụ, chi phí tối ưu cho doanh nghiệp." },
            { icon: <MapPin size={26} />, title: "Hỗ trợ 63 Tỉnh/TP", desc: "Mạng lưới Trung tâm CNTT rộng khắp, hỗ trợ 24/7." },
            { icon: <Award size={26} />, title: "Thương hiệu uy tín", desc: "Nhà cung cấp chữ ký số hàng đầu Việt Nam, giải Sao Khuê 2021." },
          ].map((item, idx) => (
            <div
              key={idx}
              className="group bg-white p-6 rounded-2xl border border-slate-100 hover:border-viettel/30 hover:shadow-lg transition-all duration-300 text-center"
            >
              <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-red-50 text-viettel flex items-center justify-center group-hover:bg-viettel group-hover:text-white transition">
                {item.icon}
              </div>
              <h3 className="font-bold text-slate-800 mb-1.5">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. BẢNG GIÁ – TAB CHÍNH: CNTT / VIỄN THÔNG                   */}
      {/* ============================================================ */}
      <section id="pricing" className="container-page py-12">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            Bảng giá giải pháp
          </h2>
          <div className="w-16 h-1 bg-viettel mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 mt-4">
            Chọn nhóm giải pháp phù hợp với nhu cầu doanh nghiệp.
          </p>
        </div>

        {/* Tab chính */}
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {[
            { k: "cntt", label: "Giải pháp CNTT", icon: <ShieldCheck size={18} /> },
            { k: "vien-thong", label: "Giải pháp Viễn thông", icon: <Phone size={18} /> },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setMainTab(t.k)}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition ${
                mainTab === t.k
                  ? "bg-viettel text-white shadow-lg shadow-red-500/30"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-viettel/40"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* ============ TAB CNTT ============ */}
        {mainTab === "cntt" && (
          <div className="space-y-12">
            {/* Chữ ký số */}
            <div>
              <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <h3 className="text-xl font-black text-slate-900">
                  Chữ ký số Viettel CA
                </h3>
                <div className="flex gap-2">
                  {[
                    { k: "toChuc", label: "Tổ chức" },
                    { k: "caNhan", label: "Cá nhân" },
                  ].map((t) => (
                    <button
                      key={t.k}
                      onClick={() => setCaTab(t.k)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                        caTab === t.k
                          ? "bg-viettel text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {caPlans[caTab].map((plan, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-viettel/40 hover:shadow-lg transition flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-400 uppercase">
                        {plan.code}
                      </span>
                      <span className="text-xs bg-red-50 text-viettel font-bold px-2 py-0.5 rounded-full">
                        {plan.code.includes("GH") ? "Gia hạn" : "Cấp mới"}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mb-3 flex-1">{plan.desc}</p>
                    <div className="text-xl font-black text-viettel mb-4">{plan.price}</div>
                    <button className="w-full bg-viettel hover:bg-red-700 text-white font-bold py-2.5 rounded-xl transition text-sm">
                      Chọn gói
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Combo CA + HĐĐT/BHXH */}
            <div>
              <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <h3 className="text-xl font-black text-slate-900">Combo Viettel CA + Dịch vụ</h3>
                <div className="flex gap-2">
                  {[
                    { k: "sInvoice", label: "CA + HĐĐT" },
                    { k: "bhxh", label: "CA + BHXH" },
                  ].map((t) => (
                    <button
                      key={t.k}
                      onClick={() => setComboTab(t.k)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                        comboTab === t.k
                          ? "bg-viettel text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredCombo.map((plan, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-viettel/40 hover:shadow-lg transition flex flex-col relative"
                  >
                    <span className="absolute -top-3 right-4 bg-viettel text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                      {plan.discount}
                    </span>
                    <span className="text-xs font-bold text-slate-400 uppercase mb-1">
                      {plan.code}
                    </span>
                    <p className="text-sm text-slate-600 mb-3 flex-1">{plan.desc}</p>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-slate-400 line-through text-xs">{plan.old}</span>
                      <span className="text-xl font-black text-viettel">{plan.now}</span>
                    </div>
                    <button className="w-full bg-viettel hover:bg-red-700 text-white font-bold py-2.5 rounded-xl transition text-sm">
                      Chọn combo
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============ TAB VIỄN THÔNG ============ */}
        {mainTab === "vien-thong" && (
          <div>
            <h3 className="text-xl font-black text-slate-900 mb-5">
              Gói thoại doanh nghiệp (LM)
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {telecomPlans.map((plan, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-viettel/40 hover:shadow-lg transition flex flex-col"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase">
                      {plan.code}
                    </span>
                    <Phone size={16} className="text-viettel" />
                  </div>
                  <p className="text-sm text-slate-600 mb-3 flex-1">{plan.desc}</p>
                  <div className="text-xl font-black text-viettel mb-4">{plan.price}</div>
                  <button className="w-full bg-viettel hover:bg-red-700 text-white font-bold py-2.5 rounded-xl transition text-sm">
                    Chọn gói
                  </button>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-400 mt-6">
              Ngoài ra còn có gói data, gói cước hỗn hợp (BN, BNF, VBF, LMF...).
              Liên hệ 1800 8009 để được tư vấn.
            </p>
          </div>
        )}
      </section>

      {/* ============================================================ */}
      {/* 4. FAQ                                                        */}
      {/* ============================================================ */}
      <section className="container-page pb-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 text-center mb-8">
            Câu hỏi thường gặp
          </h2>
          <div className="space-y-3">
            {[
              {
                q: "Viettel cung cấp những giải pháp số nào cho doanh nghiệp?",
                a: "Viettel cung cấp hệ sinh thái đa dạng: chữ ký số (Viettel CA), hóa đơn điện tử (SInvoice), kê khai BHXH điện tử (vBHXH), hợp đồng điện tử (vContract) và các gói viễn thông (thoại, data).",
              },
              {
                q: "Có ưu đãi khi dùng combo dịch vụ không?",
                a: "Có. Khi dùng combo Viettel CA + HĐĐT hoặc CA + BHXH, doanh nghiệp được ưu đãi lên đến 15% so với mua lẻ.",
              },
              {
                q: "Thời gian triển khai mất bao lâu?",
                a: "Viettel có Trung tâm CNTT tại 63 tỉnh/TP, sẵn sàng triển khai, tích hợp và hỗ trợ 24/7. Thời gian triển khai thông thường trong 24h.",
              },
              {
                q: "Có hỗ trợ dùng thử không?",
                a: "Có. Nhiều dịch vụ có gói dùng thử miễn phí như vContract (20 hợp đồng/30 ngày), SInvoice (100 hóa đơn đầu tiên), vBHXH (1 tháng).",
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
                    className={`transition-transform ${openFaq === i ? "rotate-180" : ""}`}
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
      {/* 5. FORM ĐĂNG KÝ TƯ VẤN                                       */}
      {/* ============================================================ */}
      <section id="contact" className="container-page pb-16">
        <div className="bg-slate-900 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-slate-800">
          <div className="p-10 md:w-1/2 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-viettel rounded-full mix-blend-screen filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
            <PhoneCall size={40} className="mb-6 text-red-500" />
            <h2 className="text-3xl font-black mb-4 text-white">
              Nhận tư vấn giải pháp
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Để lại thông tin, chuyên viên Viettel sẽ liên hệ tư vấn giải pháp phù
              hợp và báo giá chi tiết cho doanh nghiệp của bạn.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Tư vấn miễn phí
                24/7
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Hỗ trợ triển
                khai tại 63 tỉnh/TP
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="text-green-500" size={20} /> Hotline 1800
                8009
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
                  Giải pháp quan tâm
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-viettel focus:ring-2 focus:ring-red-100 transition bg-white">
                  <option value="ca">Chữ ký số Viettel CA</option>
                  <option value="sinvoice">Hóa đơn điện tử SInvoice</option>
                  <option value="vbhxh">Kê khai BHXH điện tử vBHXH</option>
                  <option value="vcontract">Hợp đồng điện tử vContract</option>
                  <option value="combo">Combo nhiều dịch vụ</option>
                  <option value="vien-thong">Gói viễn thông doanh nghiệp</option>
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