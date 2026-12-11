import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import { ShieldCheck, Eye, EyeOff } from "lucide-react";
import useAuth from "../hooks/useAuth";
import Button from "../components/ui/Button";

const schema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
});

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const submit = async (values) => {
    setBusy(true);
    try {
      const user = await login(values, remember);
      toast.success("Đăng nhập thành công");
      nav(
        loc.state?.from?.pathname || (user.role === "admin" ? "/admin" : "/"),
        { replace: true },
      );
    } catch (e) {
      toast.error(e.response?.data?.message || "Không thể đăng nhập");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container-page flex min-h-[750px] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg shadow-red-200">
            <ShieldCheck size={32} />
          </div>
          <h1 className="mt-6 text-3xl font-black text-slate-900">
            Chào mừng trở lại
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Đăng nhập để tiếp tục với Viettel Telecom
          </p>
        </div>

        <form onSubmit={handleSubmit(submit)} className="mt-8 grid gap-5">
          <label className="text-sm font-semibold text-slate-700">
            Email
            <input
              {...register("email")}
              type="email"
              autoComplete="email"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal text-slate-900 outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100"
              placeholder="ban@email.com"
            />
            {errors.email && (
              <span className="mt-1 block text-xs text-red-600">
                {errors.email.message}
              </span>
            )}
          </label>

          <label className="text-sm font-semibold text-slate-700">
            Mật khẩu
            <div className="relative mt-2">
              <input
                {...register("password")}
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 font-normal text-slate-900 outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100"
                placeholder="Nhập mật khẩu"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <span className="mt-1 block text-xs text-red-600">
                {errors.password.message}
              </span>
            )}
          </label>

          <div className="flex items-center justify-between">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
              />
              Ghi nhớ đăng nhập
            </label>
            <Link
              to="/forgot-password"
              className="text-sm font-semibold text-red-600 hover:underline"
            >
              Quên mật khẩu?
            </Link>
          </div>

          <Button
            disabled={busy}
            className="w-full bg-red-600 py-3 text-base shadow-lg shadow-red-200 hover:bg-red-700"
          >
            {busy ? "Đang đăng nhập..." : "Đăng nhập"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Chưa có tài khoản?{" "}
          <Link
            to="/register"
            className="font-bold text-red-600 hover:underline"
          >
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </div>
  );
}
