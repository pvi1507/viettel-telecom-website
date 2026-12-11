import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  ArrowRight,
  Flame,
  ChevronRight,
  X,
  Clock,
  Newspaper,
} from "lucide-react";

const categories = [
  "Tất cả",
  "Tin Dịch vụ",
  "Tin khuyến mại",
  "Tin Dịch vụ Doanh nghiệp",
  "Tin My Viettel",
];

// Dữ liệu tin tức mẫu
const newsList = [
  {
    id: 1,
    category: "Tin My Viettel",
    date: "01/11/2026",
    title: '"Duo" đúng nghĩa: Mua eSIM Viettel, nhân đôi data mỗi ngày',
    description:
      "Khám phá ưu đãi eSIM Viettel với dung lượng data hấp dẫn, giúp khách hàng thoải mái kết nối và trải nghiệm các dịch vụ số.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200",
    featured: true,
  },
  {
    id: 2,
    category: "Tin Dịch vụ",
    date: "30/10/2026",
    title: "Trải nghiệm công nghệ 5G Viettel với tốc độ kết nối vượt trội",
    description:
      "Công nghệ 5G mang đến trải nghiệm kết nối nhanh chóng, ổn định và mở ra nhiều tiện ích trong cuộc sống hiện đại.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900",
  },
  {
    id: 3,
    category: "Tin khuyến mại",
    date: "28/10/2026",
    title: "Nhận ưu đãi hấp dẫn khi đăng ký các gói cước Internet Viettel",
    description:
      "Khám phá những chương trình ưu đãi dành cho khách hàng đăng ký dịch vụ Internet và truyền hình Viettel.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900",
  },
  {
    id: 4,
    category: "Tin Dịch vụ Doanh nghiệp",
    date: "26/10/2026",
    title: "Viettel đồng hành cùng doanh nghiệp trong hành trình chuyển đổi số",
    description:
      "Các giải pháp công nghệ hiện đại giúp doanh nghiệp nâng cao hiệu quả hoạt động và tối ưu quy trình quản lý.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
  },
  {
    id: 5,
    category: "Tin My Viettel",
    date: "24/10/2026",
    title: "Khám phá những tiện ích nổi bật trên ứng dụng My Viettel",
    description:
      "Quản lý thuê bao, thanh toán cước và đăng ký dịch vụ dễ dàng ngay trên ứng dụng My Viettel.",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=900",
  },
  {
    id: 6,
    category: "Tin khuyến mại",
    date: "22/10/2026",
    title: "Nhiều ưu đãi dành cho khách hàng sử dụng dịch vụ Viettel",
    description:
      "Cập nhật các chương trình ưu đãi và những quyền lợi dành riêng cho khách hàng Viettel.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900",
  },
  {
    id: 7,
    category: "Tin Dịch vụ",
    date: "20/10/2026",
    title: "Giải pháp Internet và truyền hình cho mọi gia đình",
    description:
      "Tận hưởng kết nối Internet tốc độ cao cùng kho nội dung giải trí phong phú dành cho gia đình.",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=900",
  },
];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [selectedNews, setSelectedNews] = useState(null);

  // Lọc tin theo danh mục
  const filteredNews =
    activeCategory === "Tất cả"
      ? newsList
      : newsList.filter((news) => news.category === activeCategory);

  // Chọn tin nổi bật đầu tiên trong danh sách
  const mainNews = filteredNews[0];
  const sideNews = filteredNews.slice(1, 3);
  const remainingNews = filteredNews.slice(3);

  const openNews = (news) => {
    setSelectedNews(news);
    document.body.style.overflow = "hidden";
  };

  const closeNews = () => {
    setSelectedNews(null);
    document.body.style.overflow = "";
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Breadcrumb */}
      <div className="container-page pt-8">
        <div className="flex items-center gap-3 text-sm">
          <Link to="/" className="text-slate-600 transition hover:text-red-600">
            Trang chủ
          </Link>

          <ChevronRight size={17} className="text-slate-400" />

          <span className="font-semibold text-[#ed1c24]">Tin tức sự kiện</span>
        </div>
      </div>

      {/* Main content */}
      <main className="container-page pb-20 pt-10">
        {/* Page title */}
        <div className="mb-12 text-center">
          <div className="mb-3 flex items-center justify-center gap-2 text-[#ed1c24]">
            <Newspaper size={22} />
            <span className="text-xs font-bold tracking-[3px]">
              VIETTEL TELECOM
            </span>
          </div>

          <h1 className="text-3xl font-black text-slate-800 md:text-4xl">
            TIN TỨC SỰ KIỆN
          </h1>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#ed1c24]" />

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
            Cập nhật những thông tin mới nhất về dịch vụ, công nghệ, chương
            trình khuyến mại và hoạt động nổi bật của Viettel.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(300px,0.9fr)]">
          {/* Left column */}
          <section className="min-w-0">
            {/* Category tabs */}
            <div className="mb-5 overflow-x-auto border-b border-slate-200">
              <div className="flex min-w-max items-center gap-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`relative whitespace-nowrap px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                      activeCategory === category
                        ? "text-[#ed1c24]"
                        : "text-slate-600 hover:text-[#ed1c24]"
                    }`}
                  >
                    {category}

                    {activeCategory === category && (
                      <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-[#ed1c24]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Featured main news */}
            {mainNews ? (
              <article className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-lg">
                <button
                  onClick={() => openNews(mainNews)}
                  className="block w-full overflow-hidden text-left"
                >
                  <div className="relative aspect-[16/8] overflow-hidden">
                    <img
                      src={mainNews.image}
                      alt={mainNews.title}
                      className="h-full w-full object-cover transition duration-700 hover:scale-105"
                    />

                    <span className="absolute left-5 top-5 rounded-full bg-[#ed1c24] px-4 py-2 text-xs font-bold text-white shadow-lg">
                      TIN NỔI BẬT
                    </span>
                  </div>
                </button>

                <div className="p-5 md:p-7">
                  <div className="mb-4 flex flex-wrap items-center gap-4 text-sm">
                    <span className="font-bold text-[#ed1c24]">
                      {mainNews.category}
                    </span>

                    <span className="flex items-center gap-2 text-slate-400">
                      <CalendarDays size={15} />
                      {mainNews.date}
                    </span>
                  </div>

                  <button
                    onClick={() => openNews(mainNews)}
                    className="text-left text-xl font-bold leading-8 text-slate-800 transition hover:text-[#ed1c24] md:text-2xl"
                  >
                    {mainNews.title}
                  </button>

                  <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-500">
                    {mainNews.description}
                  </p>

                  <button
                    onClick={() => openNews(mainNews)}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#ed1c24] transition hover:gap-3"
                  >
                    Đọc bài viết
                    <ArrowRight size={17} />
                  </button>
                </div>
              </article>
            ) : (
              <div className="rounded-2xl bg-white py-20 text-center text-slate-500">
                Chưa có bài viết trong danh mục này.
              </div>
            )}

            {/* Other news */}
            {remainingNews.length > 0 && (
              <section className="mt-12">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-800">
                    Tin tức mới nhất
                  </h2>

                  <span className="text-sm text-slate-400">
                    {filteredNews.length} bài viết
                  </span>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  {remainingNews.map((news) => (
                    <article
                      key={news.id}
                      className="group overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <button
                        onClick={() => openNews(news)}
                        className="block w-full overflow-hidden"
                      >
                        <div className="aspect-[16/9] overflow-hidden">
                          <img
                            src={news.image}
                            alt={news.title}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        </div>
                      </button>

                      <div className="p-5">
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#ed1c24]">
                            {news.category}
                          </span>

                          <span className="text-xs text-slate-400">
                            {news.date}
                          </span>
                        </div>

                        <button
                          onClick={() => openNews(news)}
                          className="line-clamp-2 text-left font-bold leading-6 text-slate-800 transition hover:text-[#ed1c24]"
                        >
                          {news.title}
                        </button>

                        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                          {news.description}
                        </p>

                        <button
                          onClick={() => openNews(news)}
                          className="mt-4 flex items-center gap-2 text-sm font-bold text-[#ed1c24]"
                        >
                          Xem chi tiết
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </section>

          {/* Right column: Featured news */}
          <aside className="lg:sticky lg:top-24">
            <div className="mb-6 flex items-center gap-3">
              <Flame size={25} className="fill-[#ed1c24] text-[#ed1c24]" />

              <h2 className="text-xl font-bold text-slate-800">
                Tin tức nổi bật
              </h2>
            </div>

            <div className="space-y-6">
              {sideNews.length > 0 ? (
                sideNews.map((news, index) => (
                  <article
                    key={news.id}
                    className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg"
                  >
                    <button
                      onClick={() => openNews(news)}
                      className="block w-full overflow-hidden"
                    >
                      <div className="aspect-[16/9] overflow-hidden">
                        <img
                          src={news.image}
                          alt={news.title}
                          className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                      </div>
                    </button>

                    <div className="border border-t-0 border-slate-100 p-5">
                      <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <CalendarDays size={14} />
                        {news.date}
                      </div>

                      <button
                        onClick={() => openNews(news)}
                        className="text-left text-base font-bold leading-7 text-slate-800 transition hover:text-[#ed1c24]"
                      >
                        {news.title}
                      </button>
                    </div>
                  </article>
                ))
              ) : (
                <p className="rounded-xl bg-white p-6 text-sm text-slate-500">
                  Chưa có tin nổi bật trong danh mục này.
                </p>
              )}
            </div>

            {/* Newsletter banner */}
            <div className="mt-7 overflow-hidden rounded-2xl bg-gradient-to-br from-[#ed1c24] to-[#a90015] p-6 text-white">
              <p className="text-xs font-bold tracking-widest text-red-100">
                VIETTEL TELECOM
              </p>

              <h3 className="mt-3 text-xl font-black leading-8">
                Luôn cập nhật những thông tin mới nhất!
              </h3>

              <p className="mt-3 text-sm leading-6 text-red-50">
                Khám phá các dịch vụ, ưu đãi và tiện ích công nghệ từ Viettel.
              </p>

              <Link
                to="/products"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#ed1c24] transition hover:bg-red-50"
              >
                Khám phá ngay
                <ArrowRight size={17} />
              </Link>
            </div>
          </aside>
        </div>

        {/* Additional news */}
        {remainingNews.length === 0 && filteredNews.length > 1 && (
          <div className="mt-8 text-center text-sm text-slate-400">
            Bạn đang xem tất cả bài viết trong danh mục này.
          </div>
        )}
      </main>

      {/* Article detail modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeNews();
            }
          }}
        >
          <div className="relative my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <button
              onClick={closeNews}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-slate-700 shadow transition hover:bg-red-50 hover:text-red-600"
              aria-label="Đóng bài viết"
            >
              <X size={22} />
            </button>

            <img
              src={selectedNews.image}
              alt={selectedNews.title}
              className="h-64 w-full object-cover md:h-80"
            />

            <div className="p-6 md:p-9">
              <span className="rounded-full bg-red-50 px-4 py-2 text-xs font-bold text-[#ed1c24]">
                {selectedNews.category}
              </span>

              <h2 className="mt-5 text-2xl font-black leading-9 text-slate-800 md:text-3xl">
                {selectedNews.title}
              </h2>

              <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
                <CalendarDays size={17} />
                {selectedNews.date}
                <Clock size={16} className="ml-3" />
                Tin tức Viettel
              </div>

              <div className="my-6 h-px bg-slate-100" />

              <p className="text-base leading-8 text-slate-600">
                {selectedNews.description}
              </p>

              <p className="mt-5 text-sm leading-7 text-slate-500">
                Viettel không ngừng đổi mới và phát triển các sản phẩm, dịch vụ
                công nghệ nhằm mang đến những trải nghiệm tốt hơn cho khách
                hàng. Hãy tiếp tục theo dõi website để cập nhật thêm nhiều thông
                tin và chương trình mới.
              </p>

              <button
                onClick={closeNews}
                className="mt-8 rounded-full bg-[#ed1c24] px-7 py-3 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Đóng bài viết
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
