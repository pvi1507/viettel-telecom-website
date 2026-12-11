import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import useAuth from "../hooks/useAuth";
import { authApi } from "../api/authApi";
import Button from "../components/ui/Button";

const schema = z
  .object({
    fullName: z.string().trim().min(2, "Họ tên tối thiểu 2 ký tự"),
    email: z.string().email("Email không hợp lệ"),
    phone: z.string().optional(),
    password: z
      .string()
      .min(8, "Mật khẩu cần ít nhất 8 ký tự")
      .regex(/[A-Z]/, "Mật khẩu phải có ít nhất 1 chữ hoa")
      .regex(/[a-z]/, "Mật khẩu phải có ít nhất 1 chữ thường")
      .regex(/[0-9]/, "Mật khẩu phải có ít nhất 1 chữ số")
      .regex(
        /[^A-Za-z0-9]/,
        "Mật khẩu phải có ít nhất 1 ký tự đặc biệt (!@#$%...)",
      ),
    confirm: z.string(),
    agree: z.literal(true, {
      errorMap: () => ({
        message: "Bạn phải đồng ý với điều khoản để tiếp tục",
      }),
    }),
  })
  .refine((v) => v.password === v.confirm, {
    path: ["confirm"],
    message: "Mật khẩu xác nhận không khớp",
  });

export default function RegisterPage() {
  const { register: signup } = useAuth();
  const nav = useNavigate();
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [formData, setFormData] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const handleSendOtp = async (values) => {
    setBusy(true);
    try {
      await authApi.sendOtp({ email: values.email });
      toast.success("Đã gửi OTP, vui lòng kiểm tra email");
      setFormData(values);
      setStep(2);
    } catch (e) {
      toast.error(e.response?.data?.message || "Lỗi gửi OTP");
    } finally {
      setBusy(false);
    }
  };

  const handleRegister = async () => {
    if (otp.length !== 6) return toast.error("Nhập đủ 6 số OTP");
    setBusy(true);
    try {
      await signup({ ...formData, otp });
      toast.success("Đăng ký thành công");
      nav("/");
    } catch (e) {
      toast.error(e.response?.data?.message || "Mã OTP sai");
    } finally {
      setBusy(false);
    }
  };

  const field = (name, label, type = "text", placeholder = "") => (
    <label className="text-sm font-semibold text-slate-700">
      {label}
      <input
        {...register(name)}
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal text-slate-900 outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100"
      />
      {errors[name] && (
        <span className="mt-1 block text-xs text-red-600">
          {errors[name].message}
        </span>
      )}
    </label>
  );

  return (
    <div className="container-page flex min-h-[800px] items-center justify-center py-12">
      <div className="w-full max-w-lg rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">
        <h1 className="text-3xl font-black text-slate-900">
          {step === 1 ? "Tạo tài khoản" : "Xác thực OTP"}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {step === 1
            ? "Đăng ký để bắt đầu trải nghiệm dịch vụ Viettel."
            : `Mã OTP đã được gửi đến ${formData?.email}`}
        </p>

        {step === 1 && (
          <form
            onSubmit={handleSubmit(handleSendOtp)}
            className="mt-7 grid gap-4"
          >
            {field("fullName", "Họ và tên", "text", "Nguyễn Văn A")}
            {field("email", "Email", "email", "ban@email.com")}
            {field("phone", "Số điện thoại (Tùy chọn)", "text", "0912345678")}
            {/* Mật khẩu */}
            <label className="text-sm font-semibold text-slate-700">
              Mật khẩu
              <div className="relative mt-2">
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="Ít nhất 8 ký tự, gồm Hoa, thường, số, ký tự đặc biệt"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 font-normal text-slate-900 outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100"
                />

                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault(); // Ngăn chặn sự kiện lan truyền không mong muốn
                    setShowPassword((prev) => !prev);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-600 focus:outline-none"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
              {errors.password && (
                <span className="mt-1 block text-xs text-red-600">
                  {errors.password.message}
                </span>
              )}
            </label>
            {/* Xác nhận mật khẩu */}
            <label className="text-sm font-semibold text-slate-700">
              Xác nhận mật khẩu
              <div className="relative mt-2">
                <input
                  {...register("confirm")}
                  type={showConfirm ? "text" : "password"}
                  placeholder="Nhập lại mật khẩu"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 font-normal text-slate-900 outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100"
                />

                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowConfirm((prev) => !prev);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-600 focus:outline-none"
                >
                  {showConfirm ? "🙈" : "👁️"}
                </button>
              </div>
              {errors.confirm && (
                <span className="mt-1 block text-xs text-red-600">
                  {errors.confirm.message}
                </span>
              )}
            </label>

            <div className="mt-2">
              <label className="flex cursor-pointer items-start gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  {...register("agree")}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
                />
                <span>
                  Tôi đồng ý với{" "}
                  <a
                    href="#"
                    className="font-semibold text-red-600 hover:underline"
                  >
                    Điều khoản dịch vụ
                  </a>{" "}
                  và{" "}
                  <a
                    href="#"
                    className="font-semibold text-red-600 hover:underline"
                  >
                    Chính sách bảo mật
                  </a>{" "}
                  của Viettel Telecom.
                </span>
              </label>
              {errors.agree && (
                <span className="mt-1 block text-xs text-red-600">
                  {errors.agree.message}
                </span>
              )}
            </div>

            <Button
              disabled={busy}
              className="mt-4 w-full bg-red-600 py-3 text-base shadow-lg shadow-red-200 hover:bg-red-700"
            >
              {busy ? "Đang gửi OTP..." : "Nhận mã OTP"}
            </Button>
          </form>
        )}

        {step === 2 && (
          <div className="mt-7 grid gap-5">
            <label className="text-sm font-semibold text-slate-700">
              Mã OTP (6 số)
              <input
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-center text-2xl font-bold tracking-[0.5em] text-slate-900 outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100"
                placeholder="------"
              />
            </label>
            <Button
              disabled={busy}
              onClick={handleRegister}
              className="w-full bg-red-600 py-3 text-base shadow-lg shadow-red-200 hover:bg-red-700"
            >
              {busy ? "Đang xác thực..." : "Xác nhận đăng ký"}
            </Button>
            <Button
              variant="outline"
              onClick={() => setStep(1)}
              className="w-full border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              Quay lại nhập thông tin
            </Button>
          </div>
        )}

        <p className="mt-6 text-center text-sm text-slate-500">
          Đã có tài khoản?{" "}
          <Link className="font-bold text-red-600 hover:underline" to="/login">
            Đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
}
