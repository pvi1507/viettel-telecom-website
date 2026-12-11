export default function Loading() {
  return (
    <div className="flex min-h-48 items-center justify-center gap-3 text-slate-500">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-viettel border-t-transparent" />
      Đang tải dữ liệu...
    </div>
  );
}
