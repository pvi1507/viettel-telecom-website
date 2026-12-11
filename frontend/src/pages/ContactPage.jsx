import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  UserCheck,
  Loader2,
} from "lucide-react";
import useAuth from "../hooks/useAuth";

export default function ContactPage() {
  const { user } = useAuth(); // Tự động lấy thông tin người dùng đã đăng nhập

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Tự động điền dữ liệu người dùng nếu đã đăng nhập tài khoản
  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: user.fullName || user.name || "",
        email: user.email || "",
        phone: user.phone || prev.phone,
      }));
    }
  }, [user]);

  // HÀM GỬI FORM GỌI API BACKEND NODEMAILER
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
      } else {
        alert(data.message || "Gửi thư thất bại, vui lòng kiểm tra lại!");
      }
    } catch (error) {
      console.error("Lỗi kết nối:", error);
      alert("Không thể kết nối tới Server Backend!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* 1. BANNER ĐỎ VIETTEL */}
      <section className="relative bg-gradient-to-r from-red-600 via-red-700 to-rose-800 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="container-page max-w-5xl mx-auto px-4 relative z-10 text-center">
          <span className="bg-white/25 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4">
            Hỗ trợ 24/7
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
            Liên hệ với Viettel Telecom
          </h1>
          <p className="text-red-100 text-lg max-w-2xl mx-auto leading-relaxed">
            Chúng tôi luôn lắng nghe và sẵn sàng đồng hành cùng bạn trong mọi
            giải pháp số hóa và viễn thông.
          </p>
        </div>
      </section>

      {/* 2. THÔNG TIN & FORM LIÊN HỆ */}
      <section className="container-page max-w-6xl mx-auto px-4 py-12 -mt-10 relative z-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cột thông tin liên hệ */}
          <div className="lg:col-span-1 bg-slate-900 text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-black mb-6">Thông tin liên lạc</h3>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                Quý khách hàng có thể liên hệ trực tiếp qua hotline hoặc ghé
                thăm trụ sở chính của chúng tôi.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-red-600/30">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-200">
                      Trụ sở chính
                    </h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                      Số 1 Giang Văn Minh, P. Kim Mã, Q. Ba Đình, Hà Nội
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-red-600/30">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-200">
                      Tổng đài hỗ trợ
                    </h4>
                    <p className="text-slate-400 text-xs mt-1">
                      1800 8098 (Miễn phí 24/7)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-red-600/30">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-200">
                      Email tiếp nhận
                    </h4>
                    <p className="text-red-400 font-bold text-xs mt-1">
                      lamhan348@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-red-600/30">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-200">
                      Giờ làm việc
                    </h4>
                    <p className="text-slate-400 text-xs mt-1">
                      Thứ Hai - Chủ Nhật: 8:00 - 22:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-800">
              <Link
                to="/"
                className="text-red-400 hover:text-white font-semibold text-sm transition flex items-center gap-2"
              >
                &larr; Quay lại trang chủ
              </Link>
            </div>
          </div>

          {/* Cột Form điền thông tin */}
          <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-slate-100 flex flex-col justify-center">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-2xl font-black text-slate-900">
                  Gửi email thành công!
                </h3>
                <p className="text-slate-600 max-w-md mx-auto text-sm">
                  Thông tin của bạn đã được gửi trực tiếp đến{" "}
                  <b>lamhan348@gmail.com</b>. Ban quản trị sẽ phản hồi trong
                  thời gian sớm nhất.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: user?.fullName || "",
                      email: user?.email || "",
                      phone: user?.phone || "",
                      message: "",
                    });
                  }}
                  className="mt-4 px-6 py-2.5 bg-slate-900 text-white font-bold text-sm rounded-xl hover:bg-slate-800 transition"
                >
                  Gửi thêm nội dung khác
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <h2 className="text-2xl font-black text-slate-900">
                    Gửi thông tin tư vấn
                  </h2>

                  {/* Trạng thái nhận diện tài khoản đã đăng nhập */}
                  {user ? (
                    <div className="mt-2 inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-lg text-xs font-semibold border border-green-200">
                      <UserCheck size={16} /> Xin chào{" "}
                      <b>{user.fullName || user.name || user.email}</b>, thông
                      tin của bạn đã được tự động điền.
                    </div>
                  ) : (
                    <p className="text-slate-500 text-sm mt-1">
                      Điền đầy đủ thông tin bên dưới để gửi yêu cầu hỗ trợ trực
                      tiếp đến bộ phận tư vấn.
                    </p>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                        Họ và tên *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Nhập họ tên của bạn"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-red-600 text-slate-900 text-sm bg-slate-50/50 transition"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                        Số điện thoại *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="Nhập số điện thoại liên hệ"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-red-600 text-slate-900 text-sm bg-slate-50/50 transition"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                      Địa chỉ Email của bạn *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-red-600 text-slate-900 text-sm bg-slate-50/50 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                      Nội dung liên hệ *
                    </label>
                    <textarea
                      rows="4"
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Nhập nội dung bạn cần gửi..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-red-600 text-slate-900 text-sm bg-slate-50/50 transition resize-none"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-red-600 text-white font-bold py-3.5 rounded-xl hover:bg-red-700 transition shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Đang gửi
                        tin nhắn...
                      </>
                    ) : (
                      <>
                        <Send size={16} /> Gửi tin nhắn ngay
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. GOOGLE MAP */}
      <section className="container-page max-w-6xl mx-auto px-4 mt-12">
        <div className="bg-white p-4 rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="mb-4 px-4 pt-2">
            <h3 className="text-xl font-black text-slate-900">
              Bản đồ đường đi
            </h3>
            <p className="text-slate-500 text-sm">
              Trụ sở Tập đoàn Viettel tại Hà Nội
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md">
            <iframe
              title="Viettel Map"
              src="https://www.google.com/maps?q=Viettel+Hà+Nội&output=embed"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
