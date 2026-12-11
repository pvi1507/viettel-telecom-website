import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Search,
  Menu,
  UserRound,
  LogOut,
  X,
  Smartphone,
  CreditCard,
  Router,
  Ticket,
  ArrowRight,
  Zap,
  ChevronDown,
} from "lucide-react";
import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import viettelLogo from "../../assets/images/viettel-telecom.png";

export default function Header({ cartCount = 0 }) {
  const { user, logout } = useAuth();

  const [query, setQuery] = useState("");
  const [mobile, setMobile] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  // Tách state cho từng menu dropdown
  const [showNewsMenu, setShowNewsMenu] = useState(false);
  const [showServicesMenu, setShowServicesMenu] = useState(false);

  const navigate = useNavigate();

  // Tách riêng Trang chủ và các menu còn lại
  const homeLink = ["Trang chủ", "/"];
  const otherNavs = [
    ["Giải pháp viễn thông", "/services"],
    ["Liên hệ", "/contact"],
  ];

  // Menu Tin tức sự kiện
  const newsMenu = [
    {
      title: "Tin tức sự kiện",
      path: "/news",
    },
    {
      title: "Giới thiệu Viettel",
      path: "/about",
    },
    {
      title: "Chất lượng dịch vụ",
      path: "/quality",
    },
  ];

  // Menu Dịch vụ sản phẩm (Cập nhật theo ảnh)
  const servicesMenu = [
    { title: "Di động", path: "https://viettel.vn/vx/di-dong/" },
    { title: "Gói cước", path: "https://viettel.vn/vx/di-dong/goi-data-1/" },
    {
      title: "Dịch vụ quốc tế",
      path: "https://viettel.vn/di-dong/dich-vu-quoc-te",
    },
    { title: "Sim số", path: "https://viettel.vn/di-dong/sim-so/" },
    { title: "Chuyển trả sau", path: "https://viettel.vn/chuyentrasau" },
    {
      title: "Dịch vụ GTGT",
      path: "https://viettel.vn/vx/di-dong/dich-vu-vas",
    },
    { title: "Viettel 5G", path: "https://viettel.vn/vx/5g/" },
  ];

  // Gợi ý tìm kiếm
  const suggestions = [
    {
      title: "5G",
      icon: <Zap size={36} />,
      keyword: "5G",
    },
    {
      title: "Sim Data",
      icon: <Smartphone size={36} />,
      keyword: "SIM Data",
    },
    {
      title: "Nạp tiền/\nThanh toán",
      icon: <CreditCard size={36} />,
      keyword: "Nạp tiền",
    },
    {
      title: "Đăng ký Internet -\nTruyền hình",
      icon: <Router size={36} />,
      keyword: "Internet",
    },
    {
      title: "Nạp mã\nthẻ cào",
      icon: <Ticket size={36} />,
      keyword: "Thẻ cào",
    },
  ];

  const popularKeywords = [
    "Gói 5G10",
    "Nạp tiền điện thoại",
    "Thanh toán cước internet",
    "Thanh toán cước trả sau",
    "SD30S",
  ];

  // Xử lý tìm kiếm
  const submitSearch = (e) => {
    e.preventDefault();

    const keyword = query.trim();

    if (!keyword) return;

    setShowSearch(false);
    setMobile(false);

    navigate(`/products?search=${encodeURIComponent(keyword)}`);
  };

  const searchKeyword = (keyword) => {
    setQuery(keyword);
    setShowSearch(false);

    navigate(`/products?search=${encodeURIComponent(keyword)}`);
  };

  // Đóng tìm kiếm bằng phím ESC
  useEffect(() => {
    if (!showSearch) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setShowSearch(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showSearch]);

  // Đóng menu bằng phím ESC
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setShowNewsMenu(false);
        setShowServicesMenu(false);
        setMobile(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Đăng xuất
  const handleLogout = () => {
    logout();
    setMobile(false);
    navigate("/");
  };

  // Hàm đóng tất cả các menu
  const closeAllMenus = () => {
    setShowNewsMenu(false);
    setShowServicesMenu(false);
  };

  return (
    <>
      {/* Lớp phủ phía sau dropdown (Chỉ hiện trên desktop) */}
      {(showNewsMenu || showServicesMenu) && !mobile && (
        <div
          className="fixed inset-0 z-30 bg-black/45 transition-opacity duration-300"
          onClick={closeAllMenus}
        />
      )}

      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white">
        <div className="container-page flex h-20 items-center gap-5">
          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center"
            onClick={closeAllMenus}
          >
            <img
              src={viettelLogo}
              alt="Viettel Telecom"
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden flex-1 items-center justify-center gap-6 lg:flex">
            {/* 1. Trang chủ */}
            <NavLink
              to={homeLink[1]}
              onClick={closeAllMenus}
              className={({ isActive }) =>
                `whitespace-nowrap text-sm font-semibold transition hover:text-viettel ${
                  isActive ? "text-viettel" : "text-slate-700"
                }`
              }
            >
              {homeLink[0]}
            </NavLink>

            {/* 2. Dịch vụ sản phẩm (Dropdown) */}
            <div
              className="relative flex h-20 items-center"
              onMouseEnter={() => {
                setShowServicesMenu(true);
                setShowNewsMenu(false);
              }}
              onMouseLeave={() => setShowServicesMenu(false)}
            >
              <button
                type="button"
                onClick={() => {
                  setShowServicesMenu(!showServicesMenu);
                  setShowNewsMenu(false);
                }}
                aria-expanded={showServicesMenu}
                className={`flex h-full items-center gap-1 whitespace-nowrap border-b-4 text-sm font-semibold transition-colors duration-200 ${
                  showServicesMenu
                    ? "border-viettel text-viettel"
                    : "border-transparent text-slate-800 hover:text-viettel"
                }`}
              >
                Dịch vụ sản phẩm
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${
                    showServicesMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Dịch vụ sản phẩm - ĐÃ CHỈNH THÀNH 2 CỘT */}
              {showServicesMenu && (
                <div className="absolute left-0 top-full z-50 w-[500px] overflow-hidden rounded-b-2xl bg-white py-4 shadow-xl animate-[menuIn_0.2s_ease-out]">
                  <div className="grid grid-cols-2 gap-x-2">
                    {servicesMenu.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setShowServicesMenu(false)}
                        className="block px-6 py-3 text-base font-semibold text-slate-800 transition-all duration-200 hover:bg-red-50 hover:pl-8 hover:text-viettel"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 3. Tin tức sự kiện (Dropdown) */}
            <div
              className="relative flex h-20 items-center"
              onMouseEnter={() => {
                setShowNewsMenu(true);
                setShowServicesMenu(false);
              }}
              onMouseLeave={() => setShowNewsMenu(false)}
            >
              <button
                type="button"
                onClick={() => {
                  setShowNewsMenu(!showNewsMenu);
                  setShowServicesMenu(false);
                }}
                aria-expanded={showNewsMenu}
                className={`flex h-full items-center gap-1 whitespace-nowrap border-b-4 text-sm font-semibold transition-colors duration-200 ${
                  showNewsMenu
                    ? "border-viettel text-viettel"
                    : "border-transparent text-slate-800 hover:text-viettel"
                }`}
              >
                Tin tức sự kiện
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${
                    showNewsMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Tin tức */}
              {showNewsMenu && (
                <div className="absolute left-0 top-full z-50 w-[304px] overflow-hidden rounded-b-2xl bg-white py-7 shadow-xl animate-[menuIn_0.2s_ease-out]">
                  {newsMenu.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setShowNewsMenu(false)}
                      className="block px-6 py-3 text-base font-semibold text-slate-800 transition-all duration-200 hover:bg-red-50 hover:pl-8 hover:text-viettel"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Các menu còn lại */}
            {otherNavs.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                onClick={closeAllMenus}
                className={({ isActive }) =>
                  `whitespace-nowrap text-sm font-semibold transition hover:text-viettel ${
                    isActive ? "text-viettel" : "text-slate-700"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Search button */}
          <button
            type="button"
            onClick={() => {
              setShowSearch(true);
              closeAllMenus();
            }}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-800 transition hover:bg-slate-100 hover:text-viettel"
            aria-label="Tìm kiếm"
          >
            <Search size={23} />
          </button>

          {/* User */}
          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="max-w-28 truncate text-sm font-medium">
                {user.fullName}
              </span>

              {user.role === "admin" && (
                <Link
                  className="text-sm font-semibold text-viettel"
                  to="/admin"
                >
                  Quản trị
                </Link>
              )}

              <button
                onClick={handleLogout}
                title="Đăng xuất"
                className="rounded-lg p-2 transition hover:bg-slate-100"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-viettel px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 sm:flex"
            >
              <UserRound size={17} />
              Đăng nhập
            </Link>
          )}

          {/* Mobile menu button */}
          <button
            className="ml-auto lg:hidden"
            onClick={() => {
              setMobile(!mobile);
              closeAllMenus();
            }}
            aria-label="Mở menu"
            aria-expanded={mobile}
          >
            {mobile ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {mobile && (
          <nav className="container-page grid gap-1 border-t border-slate-100 pb-4 pt-3 lg:hidden">
            {/* 1. Trang chủ Mobile */}
            <Link
              onClick={() => {
                setMobile(false);
                closeAllMenus();
              }}
              className="rounded-lg px-3 py-3 transition hover:bg-slate-100"
              to={homeLink[1]}
            >
              {homeLink[0]}
            </Link>

            {/* 2. Dịch vụ sản phẩm Mobile */}
            <div>
              <button
                type="button"
                onClick={() => {
                  setShowServicesMenu(!showServicesMenu);
                  setShowNewsMenu(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-3 font-semibold transition hover:bg-red-50 hover:text-viettel"
              >
                Dịch vụ sản phẩm
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${
                    showServicesMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showServicesMenu && (
                <div className="ml-3 border-l-2 border-red-500 pl-3">
                  {servicesMenu.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => {
                        setShowServicesMenu(false);
                        setMobile(false);
                      }}
                      className="block rounded-lg px-3 py-3 text-sm text-slate-700 transition hover:bg-red-50 hover:text-viettel"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Tin tức sự kiện Mobile */}
            <div>
              <button
                type="button"
                onClick={() => {
                  setShowNewsMenu(!showNewsMenu);
                  setShowServicesMenu(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-3 font-semibold transition hover:bg-red-50 hover:text-viettel"
              >
                Tin tức sự kiện
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${
                    showNewsMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showNewsMenu && (
                <div className="ml-3 border-l-2 border-red-500 pl-3">
                  {newsMenu.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => {
                        setShowNewsMenu(false);
                        setMobile(false);
                      }}
                      className="block rounded-lg px-3 py-3 text-sm text-slate-700 transition hover:bg-red-50 hover:text-viettel"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Các menu khác Mobile */}
            {otherNavs.map(([label, to]) => (
              <Link
                key={to}
                onClick={() => {
                  setMobile(false);
                  closeAllMenus();
                }}
                className="rounded-lg px-3 py-3 transition hover:bg-slate-100"
                to={to}
              >
                {label}
              </Link>
            ))}

            {!user && (
              <Link
                to="/login"
                onClick={() => setMobile(false)}
                className="px-3 py-3 font-semibold text-viettel"
              >
                Đăng nhập
              </Link>
            )}

            {user && (
              <button className="px-3 py-3 text-left" onClick={handleLogout}>
                Đăng xuất
              </button>
            )}
          </nav>
        )}
      </header>

      {/* Search modal */}
      {showSearch && (
        <div
          className="search-overlay fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/65 px-3 py-8 backdrop-blur-[2px] sm:px-5 sm:py-12"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowSearch(false);
            }
          }}
        >
          <div className="search-modal relative my-auto flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-[#f7f8fa] shadow-2xl">
            {/* Close button */}
            <button
              onClick={() => setShowSearch(false)}
              className="absolute right-5 top-5 z-10 rounded-full p-2 text-slate-700 transition hover:bg-slate-200"
              aria-label="Đóng tìm kiếm"
            >
              <X size={27} />
            </button>

            <div className="overflow-y-auto px-5 pb-7 pt-16 sm:px-10 sm:pt-14">
              {/* Search input */}
              <form
                onSubmit={submitSearch}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm transition focus-within:border-red-400 focus-within:ring-2 focus-within:ring-red-100"
              >
                <Search size={24} className="shrink-0 text-slate-500" />

                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm kiếm"
                  className="w-full bg-transparent text-lg font-medium text-slate-800 outline-none placeholder:text-slate-500"
                />

                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-slate-400 transition hover:text-red-600"
                    aria-label="Xóa nội dung"
                  >
                    <X size={20} />
                  </button>
                )}
              </form>

              {/* Suggestions */}
              <section className="mt-9">
                <h2 className="mb-5 text-xl font-bold text-slate-800">
                  Gợi ý tính năng
                </h2>

                <div className="grid grid-cols-3 gap-5 sm:grid-cols-5 sm:gap-4">
                  {suggestions.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => searchKeyword(item.keyword)}
                      className="group flex min-w-0 flex-col items-center gap-2 rounded-xl px-1 py-2 text-center transition hover:bg-white hover:shadow-sm"
                    >
                      <span className="flex h-12 items-center justify-center text-[#ed1c24] transition group-hover:scale-110">
                        {item.icon}
                      </span>

                      <span className="whitespace-pre-line text-sm font-medium leading-5 text-slate-700 group-hover:text-[#ed1c24]">
                        {item.title}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Popular keywords */}
              <section className="mt-10">
                <h2 className="mb-5 text-xl font-bold text-slate-800">
                  Từ khóa nổi bật
                </h2>

                <div className="flex flex-wrap gap-2.5">
                  {popularKeywords.map((keyword) => (
                    <button
                      key={keyword}
                      type="button"
                      onClick={() => searchKeyword(keyword)}
                      className="rounded-xl bg-[#e8e8e8] px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-red-100 hover:text-[#ed1c24]"
                    >
                      {keyword}
                    </button>
                  ))}
                </div>
              </section>

              {/* More suggestions */}
              <div className="mt-7 border-t border-slate-200 pt-5">
                <p className="mb-3 text-sm font-semibold text-slate-600">
                  Bạn đang quan tâm?
                </p>

                <button
                  onClick={() => searchKeyword("Gói cước Viettel")}
                  className="flex w-full items-center justify-between rounded-xl bg-white px-4 py-3 text-left text-sm text-slate-700 transition hover:text-viettel"
                >
                  <span>Tìm hiểu các gói cước Viettel</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
