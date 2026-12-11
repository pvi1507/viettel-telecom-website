import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import { KeyRound, Mail, Eye, EyeOff } from "lucide-react";
import { authApi } from "../api/authApi";
import Button from "../components/ui/Button";

const emailSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
});

const resetSchema = z
  .object({
    otp: z.string().length(6, "Mã OTP phải có 6 chữ số"),
    newPassword: z
      .string()
      .min(8, "Mật khẩu cần ít nhất 8 ký tự")
      .regex(/[A-Z]/, "Mật khẩu phải có ít nhất 1 chữ hoa")
      .regex(/[a-z]/, "Mật khẩu phải có ít nhất 1 chữ thường")
      .regex(/[0-9]/, "Mật khẩu phải có ít nhất 1 chữ số")
      .regex(/[^A-Za-z0-9]/, "Mật khẩu phải có ít nhất 1 ký tự đặc biệt"),
    confirm: z.string(),
  })
  .refine((v) => v.newPassword === v.confirm, {
    path: ["confirm"],
    message: "Mật khẩu xác nhận không khớp",
  });

export default function ForgotPasswordPage() {
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");

  const emailForm = useForm({ resolver: zodResolver(emailSchema) });
  const resetForm = useForm({ resolver: zodResolver(resetSchema) });

  const handleSendOtp = async (values) => {
    setBusy(true);
    try {
      await authApi.forgotPassword(values);
      toast.success("Mã OTP đã được gửi đến email của bạn");
      setEmail(values.email);
      setStep(2);
    } catch (e) {
      toast.error(e.response?.data?.message || "Lỗi gửi OTP");
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async (values) => {
    setBusy(true);
    try {
      await authApi.resetPassword({
        email,
        otp: values.otp,
        newPassword: values.newPassword,
      });
      toast.success("Đặt lại mật khẩu thành công, vui lòng đăng nhập");
      nav("/login");
    } catch (e) {
      toast.error(e.response?.data?.message || "Lỗi đặt lại mật khẩu");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container-page flex min-h-[750px] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg shadow-red-200">
            <KeyRound size={32} />
          </div>
          <h1 className="mt-6 text-2xl font-black text-slate-900">
            {step === 1 ? "Quên mật khẩu?" : "Đặt lại mật khẩu"}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {step === 1
              ? "Nhập email để nhận mã xác thực khôi phục"
              : `Nhập mã OTP gửi đến ${email} và mật khẩu mới`}
          </p>
        </div>

        {step === 1 && (
          <form
            onSubmit={emailForm.handleSubmit(handleSendOtp)}
            className="mt-8 grid gap-5"
          >
            <label className="text-sm font-semibold text-slate-700">
              Email
              <div className="relative mt-2">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={20}
                />
                <input
                  {...emailForm.register("email")}
                  type="email"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 font-normal outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100"
                  placeholder="ban@email.com"
                />
              </div>
              {emailForm.formState.errors.email && (
                <span className="mt-1 block text-xs text-red-600">
                  {emailForm.formState.errors.email.message}
                </span>
              )}
            </label>
            <Button
              disabled={busy}
              className="w-full bg-red-600 py-3 shadow-lg shadow-red-200 hover:bg-red-700"
            >
              {busy ? "Đang gửi..." : "Nhận mã OTP"}
            </Button>
          </form>
        )}

        {step === 2 && (
          <form
            onSubmit={resetForm.handleSubmit(handleReset)}
            className="mt-8 grid gap-4"
          >
            <label className="text-sm font-semibold text-slate-700">
              Mã OTP
              <input
                {...resetForm.register("otp")}
                maxLength={6}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-xl font-bold tracking-[0.5em] outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100"
                placeholder="------"
              />
              {resetForm.formState.errors.otp && (
                <span className="mt-1 block text-xs text-red-600">
                  {resetForm.formState.errors.otp.message}
                </span>
              )}
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Mật khẩu mới
              <div className="relative mt-2">
                <input
                  {...resetForm.register("newPassword")}
                  type={showPass ? "text" : "password"}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 font-normal outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100"
                  placeholder="Mật khẩu mới"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {resetForm.formState.errors.newPassword && (
                <span className="mt-1 block text-xs text-red-600">
                  {resetForm.formState.errors.newPassword.message}
                </span>
              )}
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Xác nhận mật khẩu
              <input
                {...resetForm.register("confirm")}
                type="password"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100"
                placeholder="Nhập lại mật khẩu mới"
              />
              {resetForm.formState.errors.confirm && (
                <span className="mt-1 block text-xs text-red-600">
                  {resetForm.formState.errors.confirm.message}
                </span>
              )}
            </label>

            <Button
              disabled={busy}
              className="mt-2 w-full bg-red-600 py-3 shadow-lg shadow-red-200 hover:bg-red-700"
            >
              {busy ? "Đang xử lý..." : "Đặt lại mật khẩu"}
            </Button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-slate-500">
          Nhớ ra mật khẩu rồi?{" "}
          <Link to="/login" className="font-bold text-red-600 hover:underline">
            Đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
}
