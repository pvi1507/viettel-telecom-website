import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Smartphone,
  Wifi,
  Tv,
  Camera,
  Building2,
  Headphones,
  ShieldCheck,
  Zap,
  Globe2,
  Search,
  CreditCard,
  Radio,
  Router,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  Layers,
  Phone,
  Star,
  Menu,
  Gift,
  CheckCircle2,
  X,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";

import { productApi } from "../api/productApi";
import ProductCard from "../components/product/ProductCard";
import Loading from "../components/ui/Loading";

import banner1 from "../assets/images/banner1.jpg";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.jpg";
import banner4 from "../assets/images/banner4.jpg";

import { toast } from "react-toastify";

const banners = [banner1, banner2, banner3, banner4];

const quickActions = [
  {
    icon: CreditCard,
    title: "Thanh toán",
    desc: "Thanh toán dịch vụ",
  },
  {
    icon: Smartphone,
    title: "Di động",
    desc: "Khám phá gói cước",
  },
  {
    icon: Wifi,
    title: "Internet",
    desc: "Lắp mạng Viettel",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ",
    desc: "Tư vấn khách hàng",
  },
];

const services = [
  {
    icon: Smartphone,
    title: "ViettelCA",
    desc: "Chữ ký số điện tử an toàn cho cá nhân và doanh nghiệp.",
  },
  {
    icon: ShieldCheck,
    title: "vBHXH",
    desc: "Giải pháp kê khai và quản lý bảo hiểm xã hội điện tử.",
  },
  {
    icon: Layers,
    title: "SInvoice",
    desc: "Quản lý và phát hành hóa đơn điện tử tiện lợi.",
  },
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [search, setSearch] = useState("");
  const [activePackageTab, setActivePackageTab] = useState("hot");
  const [packageSlide, setPackageSlide] = useState(0);
  const carouselRef = useRef(null);

  const [showRegister, setShowRegister] = useState(false);
  const [showFailure, setShowFailure] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [phone, setPhone] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [supportCode, setSupportCode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Mở popup đăng ký
  const handleOpenRegister = (product) => {
    setSelectedProduct(product);
    setPhone("");
    setRegisterError("");
    setSupportCode("");
    setShowFailure(false);
    setShowRegister(true);
  };

  // Đóng popup
  const handleCloseRegister = () => {
    if (submitting) return;

    setShowRegister(false);
    setShowFailure(false);
    setSelectedProduct(null);
    setPhone("");
    setRegisterError("");
  };

  // Xử lý nhập số điện thoại
  const handlePhoneChange = (value) => {
    setPhone(value.replace(/\D/g, "").slice(0, 10));
    setRegisterError("");
  };

  // Gửi đăng ký
  const handleSubmitRegister = async () => {
    if (!/^0\d{9}$/.test(phone)) {
      setRegisterError("Số điện thoại phải gồm 10 chữ số.");
      return;
    }

    try {
      setSubmitting(true);
      setRegisterError("");

      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:5000/api";

      const response = await fetch(`${API_URL}/subscribers/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone,
          productId: selectedProduct.id,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setShowRegister(false);

        toast.success(`Đăng ký ${result.data.productName} thành công!`);

        setPhone("");
        setSelectedProduct(null);
      } else if (result.supportCode) {
        setSupportCode(result.supportCode);
        setShowFailure(true);
      } else {
        setRegisterError(
          result.message || "Đăng ký không thành công. Vui lòng thử lại.",
        );
      }
    } catch (error) {
      console.error("Lỗi đăng ký:", error);
      setRegisterError("Không thể kết nối máy chủ. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  // Slider banner
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // Load sản phẩm từ API
  useEffect(() => {
    let mounted = true;

    productApi
      .list({ limit: 8 })
      .then((response) => {
        if (mounted) {
          setProducts(response?.data?.items || []);
        }
      })
      .catch((error) => {
        console.error("Lỗi tải sản phẩm:", error);
        if (mounted) setProducts([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    window.location.href = `/products?search=${encodeURIComponent(search)}`;
  };

  return (
    <main className="min-h-screen bg-[#f7f7f8]">
      {/* TOP PROMOTION */}
      <div className="bg-[#c9002b] px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <Gift size={15} />
          Khám phá các sản phẩm và dịch vụ công nghệ từ Viettel
        </span>
      </div>

      {/* HERO BANNER */}
      <section className="container-page pt-6">
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="relative flex aspect-[16/7] min-h-[220px] w-full items-center justify-center overflow-hidden bg-slate-100 sm:min-h-[300px] lg:min-h-[380px]">
            {banners.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`Banner Viettel ${index + 1}`}
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${
                  currentSlide === index ? "z-10 opacity-100" : "z-0 opacity-0"
                }`}
              />
            ))}

            {/* Previous */}
            <button
              type="button"
              onClick={() =>
                setCurrentSlide(
                  (currentSlide - 1 + banners.length) % banners.length,
                )
              }
              aria-label="Banner trước"
              className="absolute left-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-[#c9002b]"
            >
              <ChevronRight className="rotate-180" size={22} />
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={() =>
                setCurrentSlide((currentSlide + 1) % banners.length)
              }
              aria-label="Banner tiếp theo"
              className="absolute right-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-[#c9002b]"
            >
              <ChevronRight size={22} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 rounded-full bg-black/30 px-4 py-2">
              {banners.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Chọn banner ${index + 1}`}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    currentSlide === index ? "w-8 bg-white" : "w-2 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="container-page pt-7">
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 shadow-sm sm:grid-cols-4 sm:p-6">
          {quickActions.map((item, index) => (
            <Link
              key={item.title}
              to={
                index === 3
                  ? "/contact"
                  : index === 2
                    ? "/services"
                    : "/products"
              }
              className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-red-50 sm:p-4"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-red-50 text-[#c9002b] transition group-hover:bg-[#c9002b] group-hover:text-white">
                <item.icon size={23} />
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS - GOI CUOC DI DONG */}

      {(() => {
        const hotPackages = products.filter(
          (p) =>
            p.packageGroup === "hot" ||
            p.packageGroup === "goi hot" ||
            p.isFeatured === true ||
            p.isFeatured === 1,
        );

        const gtgtPackages = products.filter(
          (p) => p.serviceGroup === "gtgt" || p.serviceGroup === "dich vu gtgt",
        );

        const internationalPackages = products.filter(
          (p) =>
            p.serviceGroup === "international" || p.serviceGroup === "quoc te",
        );

        const otherPackages = products.filter(
          (p) => p.packageGroup === "other" || p.packageGroup === "khac",
        );

        const monthlyPackages = products.filter(
          (p) => p.packageGroup === "30days" || p.packageGroup === "30 ngay",
        );

        const longPackages = products.filter(
          (p) => p.packageGroup === "longdays" || p.packageGroup === "dai ngay",
        );

        const featuredPackages =
          activePackageTab === "hot"
            ? hotPackages.length
              ? hotPackages
              : products
            : activePackageTab === "gtgt"
              ? gtgtPackages
              : internationalPackages;

        const currentPackages = featuredPackages.slice(
          packageSlide,
          packageSlide + 3,
        );

        const renderPackage = (product) => (
          <div
            key={product.id}
            className="overflow-hidden rounded-[26px] border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {/* HEADER ĐỎ */}
            <div className="relative overflow-hidden bg-gradient-to-r from-[#f00035] to-[#ff4057] px-7 py-5 text-white">
              <div className="absolute right-5 top-[-30px] h-24 w-24 rounded-full bg-white/10" />

              <h3 className="relative z-10 text-xl font-black">
                {product.packageCode || product.name}
                <span className="ml-2 text-base font-semibold">
                  -{" "}
                  {product.durationLabel ||
                    (product.durationDays
                      ? `${product.durationDays} ngày`
                      : "Gói cước")}
                </span>
              </h3>
            </div>

            {/* THÔNG TIN */}
            <div className="p-4 sm:p-5">
              <div className="min-h-[110px] bg-[#f5f5f5] p-4 text-[15px] leading-7 text-[#333]">
                {product.dataInfo && (
                  <div className="flex gap-2">
                    <Wifi size={18} className="mt-1 shrink-0" />
                    <span>{product.dataInfo}</span>
                  </div>
                )}

                {product.smsInfo && (
                  <div className="flex gap-2">
                    <Smartphone size={18} className="mt-1 shrink-0" />
                    <span>{product.smsInfo}</span>
                  </div>
                )}

                {product.callInfo && (
                  <div className="flex gap-2">
                    <Phone size={18} className="mt-1 shrink-0" />
                    <span>{product.callInfo}</span>
                  </div>
                )}

                {product.benefits && (
                  <div className="flex gap-2">
                    <PlayCircle size={18} className="mt-1 shrink-0" />
                    <span>{product.benefits}</span>
                  </div>
                )}

                {!product.dataInfo &&
                  !product.smsInfo &&
                  !product.callInfo &&
                  !product.benefits && (
                    <p className="line-clamp-3">{product.description}</p>
                  )}
              </div>

              <div className="mt-3 text-[26px] font-black text-[#ffff]">
                {Number(product.price).toLocaleString("vi-VN")}đ
              </div>

              <div className="mt-6 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenRegister(product)}
                  className="flex min-h-[52px] flex-1 items-center justify-center rounded-xl border border-gray-400 bg-white px-3 font-bold text-[#333] transition-all duration-300 hover:border-[#ed0034] hover:bg-[#ed0034] hover:text-white"
                >
                  Đăng ký
                </button>

                <Link
                  to={`/products/${product.id}`}
                  className="flex items-center gap-1 whitespace-nowrap px-2 font-bold text-[#ffff] hover:text-[#ed0034]"
                >
                  Xem chi tiết
                  <ChevronRight size={18} className="text-[#ed0034]" />
                </Link>
              </div>
            </div>
          </div>
        );

        const renderGroup = (title, list) => {
          if (!list.length) return null;

          return (
            <div className="mt-10">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-black uppercase text-[#292929]">
                  {title}
                </h3>

                <Link
                  to="/products"
                  className="flex items-center gap-1 text-sm font-bold hover:text-[#ed0034]"
                >
                  Xem tất cả
                  <ChevronRight size={18} className="text-[#ed0034]" />
                </Link>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {list.slice(0, 3).map(renderPackage)}
              </div>
            </div>
          );
        };

        return (
          <section className="bg-[#f7f7f7] py-14">
            <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
              {/* TIÊU ĐỀ */}
              <div className="text-center">
                <h2 className="text-3xl font-black text-[#292929] sm:text-4xl lg:text-5xl">
                  Gói cước di động theo nhu cầu
                  <span className="text-[#ed0034]"> ›</span>
                </h2>

                {/* TABS */}
                <div className="mt-7 flex flex-wrap justify-center gap-2">
                  {[
                    { id: "hot", label: "Gói cước HOT" },
                    { id: "gtgt", label: "Dịch vụ GTGT" },
                    { id: "international", label: "Dịch vụ quốc tế" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActivePackageTab(tab.id);
                        setPackageSlide(0);
                      }}
                      className={`rounded-xl border px-4 py-3 font-semibold transition ${
                        activePackageTab === tab.id
                          ? "border-[#ed0034] bg-white text-[#ed0034]"
                          : "border-transparent bg-[#eaeaea] text-gray-700 hover:bg-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* GÓI HOT */}
              {loading ? (
                <div className="py-16">
                  <Loading />
                </div>
              ) : currentPackages.length ? (
                <div className="relative mt-10 px-0 sm:px-12">
                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {currentPackages.map(renderPackage)}
                  </div>

                  {featuredPackages.length > 3 && (
                    <>
                      <button
                        onClick={() =>
                          setPackageSlide(Math.max(0, packageSlide - 1))
                        }
                        disabled={packageSlide === 0}
                        className="absolute left-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow disabled:opacity-30 sm:flex"
                      >
                        <ChevronLeft size={25} />
                      </button>

                      <button
                        onClick={() =>
                          setPackageSlide(
                            Math.min(
                              featuredPackages.length - 3,
                              packageSlide + 1,
                            ),
                          )
                        }
                        disabled={packageSlide >= featuredPackages.length - 3}
                        className="absolute right-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow disabled:opacity-30 sm:flex"
                      >
                        <ChevronRight size={25} />
                      </button>
                    </>
                  )}

                  <div className="mt-7 text-center">
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-1 text-lg font-semibold hover:text-[#ed0034]"
                    >
                      Xem tất cả
                      <ChevronRight className="text-[#ed0034]" />
                    </Link>
                  </div>
                </div>
              ) : (
                <p className="py-14 text-center text-gray-500">
                  Chưa có gói cước trong danh mục này.
                </p>
              )}

              {/* CÁC NHÓM GÓI CƯỚC */}
              {!loading && (
                <>
                  {renderGroup("Gói khác", otherPackages)}
                  {renderGroup("Gói 30 ngày", monthlyPackages)}
                  {renderGroup("Gói dài ngày", longPackages)}
                </>
              )}
            </div>
          </section>
        );
      })()}

      {/* INTERNET SECTION */}
      <section className="container-page pt-16">
        <div className="grid overflow-hidden rounded-2xl bg-[#19191c] lg:grid-cols-2">
          <div className="flex flex-col justify-center p-7 text-white sm:p-12">
            <span className="text-sm font-bold uppercase tracking-widest text-red-400">
              Internet - Truyền hình
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
              Kết nối mạnh mẽ.
              <span className="block text-red-500">
                Giải trí không giới hạn.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Khám phá các giải pháp internet tốc độ cao, truyền hình và thiết
              bị kết nối cho gia đình.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-lg bg-[#c9002b] px-6 py-3 font-bold text-white hover:bg-red-700"
              >
                Khám phá dịch vụ
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 font-bold text-white hover:bg-white/10"
              >
                Tư vấn lắp đặt
              </Link>
            </div>
          </div>

          <div className="grid min-h-[300px] grid-cols-2 gap-3 bg-gradient-to-br from-red-700 to-[#8d001f] p-7 sm:p-10">
            {[
              { icon: Wifi, title: "Internet", desc: "Kết nối tốc độ cao" },
              { icon: Tv, title: "Truyền hình", desc: "Giải trí đa dạng" },
              { icon: Camera, title: "Camera", desc: "An toàn gia đình" },
              { icon: Router, title: "WiFi", desc: "Kết nối mọi nơi" },
            ].map((item) => (
              <Link
                to="/services"
                key={item.title}
                className="flex flex-col justify-center rounded-xl border border-white/15 bg-white/10 p-5 text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <item.icon size={30} />
                <h3 className="mt-5 font-black">{item.title}</h3>
                <p className="mt-1 text-xs text-white/70">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL SERVICES */}
      <section className="container-page py-20">
        <div className="mb-8">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#c9002b]">
            Giải pháp số
          </p>
          <h2 className="mt-3 text-2xl font-black text-slate-900 sm:text-3xl">
            Dịch vụ dành cho doanh nghiệp
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
            Các giải pháp công nghệ hỗ trợ doanh nghiệp quản lý, vận hành và
            phát triển hiệu quả.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {services.map((service) => (
            <Link
              to="/services"
              key={service.title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-red-50 text-[#c9002b]">
                <service.icon size={24} />
              </div>

              <h3 className="mt-5 text-xl font-black text-slate-900">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {service.desc}
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#c9002b]">
                Tìm hiểu thêm
                <ArrowUpRight
                  size={17}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CUSTOMER SUPPORT */}
      <section className="container-page pb-16">
        <div className="flex flex-col items-start justify-between gap-7 rounded-2xl border border-red-100 bg-white p-7 shadow-sm sm:flex-row sm:items-center sm:p-10">
          <div className="flex items-start gap-5">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-red-50 text-[#c9002b]">
              <Headphones size={28} />
            </div>

            <div>
              <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                Chúng tôi luôn sẵn sàng hỗ trợ
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-7 text-slate-500">
                Cần tư vấn sản phẩm, dịch vụ hoặc giải pháp? Hãy liên hệ với
                Viettel để được hỗ trợ.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#c9002b] px-6 py-3.5 font-bold text-white transition hover:bg-red-800"
          >
            Liên hệ ngay
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* POPUP ĐĂNG KÝ GÓI CƯỚC */}
      {showRegister && selectedProduct && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 py-6"
          onClick={handleCloseRegister}
        >
          <div
            className="relative w-full max-w-[650px] rounded-2xl bg-white p-6 shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* NÚT ĐÓNG */}
            <button
              type="button"
              onClick={handleCloseRegister}
              disabled={submitting}
              className="absolute right-5 top-5 text-gray-500 transition hover:text-[#ed0034]"
            >
              <X size={25} />
            </button>

            {!showFailure ? (
              <>
                <h2 className="text-center text-2xl font-black text-[#292929] sm:text-3xl">
                  Xác nhận mua gói cước
                </h2>

                <p className="mt-5 text-center text-base text-gray-500">
                  Nhập số điện thoại muốn đăng ký gói cước
                </p>

                {/* THÔNG TIN GÓI */}
                <div className="mt-6 text-center">
                  <h3 className="text-lg font-bold text-[#ed0034]">
                    {selectedProduct.packageCode || selectedProduct.name}
                  </h3>

                  <p className="mt-2 text-xl font-black text-gray-900">
                    {Number(selectedProduct.price).toLocaleString("vi-VN")}đ
                  </p>
                </div>

                {/* NHẬP SỐ ĐIỆN THOẠI */}
                <div className="mt-6">
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder="Số điện thoại"
                    disabled={submitting}
                    className="h-[62px] w-full rounded-xl border border-gray-300 px-5 text-base outline-none transition focus:border-[#ed0034] focus:ring-2 focus:ring-red-100"
                  />

                  {registerError && (
                    <p className="mt-2 text-sm text-red-600">{registerError}</p>
                  )}
                </div>

                {/* BUTTON */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={handleCloseRegister}
                    disabled={submitting}
                    className="h-14 rounded-xl border border-gray-400 font-semibold text-gray-800 transition hover:bg-gray-100 disabled:opacity-50"
                  >
                    Hủy
                  </button>

                  <button
                    type="button"
                    onClick={handleSubmitRegister}
                    disabled={phone.length !== 10 || submitting}
                    className="h-14 rounded-xl bg-[#ed0034] font-semibold text-white transition hover:bg-[#c9002b] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
                  >
                    {submitting ? "Đang xử lý..." : "Đồng ý"}
                  </button>
                </div>
              </>
            ) : (
              /* THÔNG BÁO THẤT BẠI */
              <div className="py-5 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-red-50 text-[#ed0034]">
                  <X size={32} />
                </div>

                <h2 className="mt-5 text-2xl font-black text-gray-900">
                  Không thành công
                </h2>

                <p className="mt-4 text-gray-600">
                  Không tìm thấy thông tin thuê bao.
                </p>

                <p className="mt-3 text-sm text-gray-500">Mã hỗ trợ:</p>

                <p className="mt-1 text-lg font-black text-[#ed0034]">
                  {supportCode}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setShowFailure(false);
                    setPhone("");
                    setRegisterError("");
                  }}
                  className="mt-7 w-full rounded-xl bg-[#ed0034] py-3 font-bold text-white transition hover:bg-[#c9002b]"
                >
                  Quay lại
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
