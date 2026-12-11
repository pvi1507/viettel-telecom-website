export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition disabled:opacity-50";
  const styles = {
    primary: "bg-viettel text-white hover:bg-red-700",
    outline:
      "border border-slate-300 bg-white hover:border-viettel hover:text-viettel",
    dark: "bg-slate-900 text-white hover:bg-slate-700",
  };
  return (
    <button
      className={`${base} ${styles[variant] || styles.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
