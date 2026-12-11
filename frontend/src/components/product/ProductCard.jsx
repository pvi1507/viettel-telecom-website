import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, X, Smartphone } from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";
import { toast } from "react-toastify";

export default function ProductCard({ product }) {
  const [showRegister, setShowRegister] = useState(false);
  const [showFailure, setShowFailure] = useState(false);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [supportCode, setSupportCode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isPackage = product.isPackage === true || product.isPackage === 1;

  // Mở popup đăng ký
  const handleRegister = () => {
    setPhone("");
    setError("");
    setSupportCode("");
    setShowFailure(false);
    setShowRegister(true);
  };

  // Đóng popup
  const handleClose = () => {
    if (submitting) return;

    setShowRegister(false);
    setShowFailure(false);
    setError("");
  };

  // Đăng ký gói cước
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^0\d{9}$/.test(phone)) {
      setError("Số điện thoại phải gồm 10 chữ số.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:5000/api";

      const response = await fetch(`${API_URL}/subscribers/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone,
          productId: product.id,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setShowRegister(false);
        setPhone("");

        toast.success(`Đăng ký ${result.data.productName} thành công!`);

        return;
      }

      if (result.supportCode) {
        setSupportCode(result.supportCode);
        setShowFailure(true);
        return;
      }

      setError(result.message || "Có lỗi xảy ra.");
    } catch (error) {
      console.error("Registration error:", error);
      setError("Không thể kết nối máy chủ. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {isPackage ? (
        /* CARD GÓI CƯỚC */
        <Card className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          {/* HEADER ĐỎ */}
          <Link
            to={`/products/${product.id}`}
            className="relative block overflow-hidden bg-gradient-to-r from-[#ed0039] to-[#ff3653] px-4 py-4 text-white"
          >
            <div className="pointer-events-none absolute -right-4 -top-8 h-24 w-28 rounded-full bg-white/10" />

            <h3 className="relative text-base font-black">
              {product.packageCode || product.name}
            </h3>

            <p className="relative mt-1 text-xs font-semibold text-white/90">
              {product.durationLabel || "Gói cước Viettel"}
            </p>
          </Link>

          {/* THÔNG TIN GÓI */}
          <div className="p-3 sm:p-4">
            <div className="min-h-[100px] bg-[#f5f5f5] p-3 text-sm leading-6 text-gray-800">
              {product.dataInfo && (
                <p className="font-medium">
                  <span className="mr-1">◉</span>
                  Data: {product.dataInfo}
                </p>
              )}

              {product.smsInfo && (
                <p className="font-medium">
                  <span className="mr-1">✉</span>
                  {product.smsInfo}
                </p>
              )}

              {product.callInfo && (
                <p className="font-medium">
                  <span className="mr-1">☎</span>
                  {product.callInfo}
                </p>
              )}

              {product.benefits && (
                <p className="font-medium text-gray-700">{product.benefits}</p>
              )}

              {!product.dataInfo &&
                !product.smsInfo &&
                !product.callInfo &&
                !product.benefits && <p>{product.description}</p>}
            </div>

            {/* GIÁ */}
            <div className="mt-3 text-2xl font-black text-[#292929]">
              {Number(product.price).toLocaleString("vi-VN")}đ
            </div>

            {/* BUTTON ĐĂNG KÝ */}
            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                disabled={product.stock < 1}
                onClick={handleRegister}
                className="
                  flex min-h-[52px] flex-1
                  items-center justify-center
                  rounded-xl
                  border border-gray-400
                  bg-white
                  px-3 py-3
                  text-sm font-bold
                  !text-[#292929]
                  opacity-100
                  transition-all duration-300
                  hover:border-[#ed0039]
                  hover:bg-[#ed0039]
                  hover:!text-white
                  active:scale-[0.98]
                  disabled:cursor-not-allowed
                  disabled:bg-gray-200
                  disabled:!text-gray-400
                  disabled:opacity-100
                "
              >
                Đăng ký
              </button>

              <Link
                to={`/products/${product.id}`}
                className="
                  flex shrink-0 items-center gap-1
                  whitespace-nowrap px-2
                  text-sm font-bold text-gray-900
                  transition-colors duration-300
                  hover:text-[#ed0039]
                "
              >
                Xem chi tiết
                <ArrowUpRight size={17} className="text-[#ed0039]" />
              </Link>
            </div>
          </div>
        </Card>
      ) : (
        /* CARD SẢN PHẨM THÔNG THƯỜNG */
        <Card className="group overflow-hidden rounded-2xl border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <Link
            to={`/products/${product.id}`}
            className="block overflow-hidden bg-slate-50"
          >
            <img
              src={
                product.imageUrl || "https://placehold.co/600x400?text=Viettel"
              }
              alt={product.name}
              className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </Link>

          <div className="p-5">
            <div className="text-xs font-bold uppercase tracking-wide text-viettel">
              {product.categoryName || "Viettel Telecom"}
            </div>

            <Link to={`/products/${product.id}`}>
              <h3 className="mt-2 min-h-12 font-bold text-slate-900 hover:text-viettel">
                {product.name}
              </h3>
            </Link>

            <p className="mt-2 line-clamp-2 min-h-10 text-sm text-slate-500">
              {product.description}
            </p>

            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="text-lg font-black text-viettel">
                {Number(product.price).toLocaleString("vi-VN")}₫
              </span>

              <span className="text-xs text-slate-500">
                Còn {product.stock}
              </span>
            </div>

            <div className="mt-4 flex gap-2">
              <Button
                className="flex-1 px-3 py-2.5 text-sm"
                disabled={product.stock < 1}
                onClick={handleRegister}
              >
                <Smartphone size={16} />
                Đăng ký
              </Button>

              <Link
                to={`/products/${product.id}`}
                className="grid place-items-center rounded-xl border px-3 hover:border-viettel hover:text-viettel"
                aria-label="Xem chi tiết"
              >
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </Card>
      )}

      {/* POPUP ĐĂNG KÝ */}
      {showRegister && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 px-4 py-6"
          onClick={handleClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[650px] overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            {!showFailure ? (
              <div className="relative px-6 py-10 sm:px-12">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={submitting}
                  className="absolute right-5 top-4 text-slate-700"
                >
                  <X size={27} />
                </button>

                <h2 className="text-center text-2xl font-black text-[#292929]">
                  Xác nhận mua gói cước
                </h2>

                <p className="mt-4 text-center text-base text-gray-500">
                  Nhập số điện thoại muốn đăng ký gói cước
                </p>

                <div className="mt-5 text-center text-sm font-semibold text-[#ed0039]">
                  {product.name}
                </div>

                <div className="mt-2 text-center font-bold">
                  {Number(product.price).toLocaleString("vi-VN")}đ
                </div>

                <form onSubmit={handleSubmit} className="mt-5">
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/\D/g, ""));
                      setError("");
                    }}
                    placeholder="Số điện thoại"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3.5 outline-none transition focus:border-[#ed0039]"
                  />

                  {error && (
                    <p className="mt-2 text-sm text-red-600">{error}</p>
                  )}

                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={handleClose}
                      disabled={submitting}
                      className="rounded-xl border border-gray-500 py-3 font-semibold"
                    >
                      Hủy
                    </button>

                    <button
                      type="submit"
                      disabled={phone.length !== 10 || submitting}
                      className="rounded-xl bg-[#ed0039] py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
                    >
                      {submitting ? "Đang xử lý..." : "Đồng ý"}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* ĐĂNG KÝ THẤT BẠI */
              <div className="px-6 py-10 text-center sm:px-12">
                <div className="mx-auto flex h-[88px] w-[88px] items-center justify-center rounded-full border-[7px] border-red-600 text-red-600">
                  <X size={55} strokeWidth={3} />
                </div>

                <h2 className="mt-6 text-3xl font-black text-[#292929]">
                  Không thành công
                </h2>

                <p className="mt-5 text-base leading-8 text-gray-500 sm:text-xl">
                  Không tìm thấy thông tin thuê bao.
                  <br />
                  Mã hỗ trợ:
                  <br />
                  <span className="font-bold text-red-600">{supportCode}</span>
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setShowFailure(false);
                    setError("");
                    setPhone("");
                  }}
                  className="mt-6 w-full rounded-xl bg-[#ed0039] py-3.5 text-lg font-bold text-white transition hover:bg-red-700"
                >
                  Quay lại
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
