import { useState } from "react";
import { Link } from "react-router-dom";
import qualityHero from "../assets/images/banner_dich_vu.png";
import {
  ChevronRight,
  ShieldCheck,
  Signal,
  FileText,
  Search,
  ChevronDown,
  ChevronUp,
  RadioTower,
  Wifi,
  Smartphone,
  Headphones,
  ClipboardCheck,
  Download,
  ExternalLink,
  CircleCheck,
  Info,
} from "lucide-react";

const categories = [
  {
    id: "quality",
    label: "Quản lý chất lượng",
    icon: ShieldCheck,
  },
  {
    id: "coverage",
    label: "Vùng phủ dịch vụ",
    icon: Signal,
  },
  {
    id: "documents",
    label: "Văn bản & biểu mẫu",
    icon: FileText,
  },
];

const qualityItems = [
  {
    id: 1,
    title: "Chất lượng dịch vụ viễn thông di động",
    description:
      "Thông tin về công tác quản lý, theo dõi và công bố chất lượng dịch vụ viễn thông di động.",
    icon: Smartphone,
    tag: "Dịch vụ di động",
  },
  {
    id: 2,
    title: "Chất lượng dịch vụ truy nhập Internet",
    description:
      "Thông tin về chất lượng dịch vụ truy nhập Internet và các tiêu chuẩn kỹ thuật áp dụng.",
    icon: Wifi,
    tag: "Dịch vụ Internet",
  },
  {
    id: 3,
    title: "Chất lượng dịch vụ truyền hình",
    description:
      "Thông tin về các chỉ tiêu chất lượng kỹ thuật và chất lượng phục vụ của dịch vụ truyền hình.",
    icon: RadioTower,
    tag: "Dịch vụ truyền hình",
  },
  {
    id: 4,
    title: "Tiếp nhận và xử lý phản ánh khách hàng",
    description:
      "Các kênh tiếp nhận yêu cầu, thắc mắc và phản ánh liên quan đến chất lượng dịch vụ.",
    icon: Headphones,
    tag: "Hỗ trợ khách hàng",
  },
];

const documentGroups = [
  {
    title: "Quy chuẩn kỹ thuật",
    description:
      "Các quy chuẩn kỹ thuật quốc gia áp dụng cho dịch vụ viễn thông theo từng loại hình dịch vụ.",
    items: [
      "Quy chuẩn kỹ thuật về chất lượng dịch vụ điện thoại trên mạng viễn thông di động mặt đất.",
      "Quy chuẩn kỹ thuật về chất lượng dịch vụ truy nhập Internet trên mạng viễn thông di động mặt đất.",
      "Quy chuẩn kỹ thuật về chất lượng dịch vụ truy nhập Internet băng rộng cố định mặt đất.",
    ],
  },
  {
    title: "Công bố và báo cáo chất lượng",
    description:
      "Thông tin công bố chất lượng dịch vụ và các báo cáo chất lượng được cung cấp theo quy định.",
    items: [
      "Bản công bố chất lượng dịch vụ viễn thông.",
      "Báo cáo chất lượng dịch vụ định kỳ.",
      "Thông tin kết quả kiểm tra, đo kiểm chất lượng dịch vụ.",
    ],
  },
  {
    title: "Thông tin và biểu mẫu khách hàng",
    description:
      "Các thông tin liên quan đến hợp đồng, điều kiện sử dụng và biểu mẫu dịch vụ.",
    items: [
      "Mẫu thông tin hợp đồng cung cấp dịch vụ.",
      "Điều kiện giao dịch chung và thông tin sử dụng dịch vụ.",
      "Văn bản, biểu mẫu liên quan khác.",
    ],
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-9">
      <p className="text-sm font-bold uppercase tracking-[2px] text-[#c40000]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-2xl font-black text-gray-900 md:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl leading-7 text-gray-500">{description}</p>
      )}
    </div>
  );
}

export default function QualityPage() {
  const [activeCategory, setActiveCategory] = useState("quality");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedGroup, setExpandedGroup] = useState(0);

  const filteredItems = qualityItems.filter((item) => {
    const keyword = searchTerm.toLowerCase();
    return (
      item.title.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword) ||
      item.tag.toLowerCase().includes(keyword)
    );
  });

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-gray-800">
      {/* HERO */}
      <section className="relative overflow-hidden bg-red-700">
        {/* Ảnh nền */}
        <img
          src={qualityHero}
          alt="Chất lượng dịch vụ Viettel"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Lớp phủ giúp chữ dễ đọc */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/85 via-red-900/60 to-red-900/20" />

        {/* Nội dung Hero */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/80">
            Viettel Telecom
          </p>

          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight text-white md:text-5xl">
            QUẢN LÝ CHẤT LƯỢNG DỊCH VỤ
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-white/90 md:text-lg">
            Viettel không ngừng nâng cao chất lượng dịch vụ, mang đến trải
            nghiệm kết nối tốt nhất cho khách hàng.
          </p>
        </div>
      </section>

      {/* INTRO STATS / COMMITMENT */}
      <section className="container-page -mt-1 py-12 md:py-16">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#c40000]">
              <ShieldCheck size={25} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Quản lý chất lượng</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Theo dõi và quản lý chất lượng dịch vụ theo quy định.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#c40000]">
              <Signal size={25} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Công khai thông tin</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Cung cấp thông tin về dịch vụ và phạm vi cung cấp.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#c40000]">
              <Headphones size={25} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Hỗ trợ khách hàng</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Tiếp nhận yêu cầu và phản ánh trong quá trình sử dụng.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section
        id="quality-content"
        className="container-page scroll-mt-24 pb-20"
      >
        <div className="grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          {/* SIDEBAR */}
          <aside className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h3 className="mb-5 text-lg font-black text-gray-900">
              Danh mục thông tin
            </h3>

            <div className="grid gap-2">
              {categories.map((category) => {
                const Icon = category.icon;
                const isActive = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    onClick={() => {
                      setActiveCategory(category.id);
                      setSearchTerm("");
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#c40000] text-white shadow-md"
                        : "text-gray-600 hover:bg-red-50 hover:text-[#c40000]"
                    }`}
                  >
                    <Icon size={19} />
                    <span>{category.label}</span>
                    <ChevronRight size={16} className="ml-auto" />
                  </button>
                );
              })}
            </div>

            <div className="mt-7 rounded-xl bg-gray-50 p-4">
              <div className="flex items-center gap-2 text-[#c40000]">
                <Info size={18} />
                <span className="text-sm font-bold">Thông tin hỗ trợ</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-gray-500">
                Nếu cần hỗ trợ về dịch vụ, khách hàng có thể liên hệ tổng đài
                chăm sóc khách hàng Viettel.
              </p>
              <a
                href="tel:18008098"
                className="mt-3 inline-flex items-center gap-2 font-bold text-[#c40000] hover:underline"
              >
                1800 8098
                <ExternalLink size={14} />
              </a>
            </div>
          </aside>

          {/* CONTENT PANEL */}
          <div className="min-w-0 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-8">
            {activeCategory === "quality" && (
              <>
                <SectionHeading
                  eyebrow="Thông tin công khai"
                  title="Quản lý chất lượng dịch vụ"
                  description="Thông tin về công tác quản lý, giám sát và công bố chất lượng các dịch vụ viễn thông."
                />

                <div className="relative mb-8">
                  <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Tìm kiếm thông tin chất lượng dịch vụ..."
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#c40000] focus:bg-white focus:ring-2 focus:ring-red-100"
                  />
                </div>

                <div className="grid gap-4">
                  {filteredItems.length > 0 ? (
                    filteredItems.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.id}
                          className="group flex flex-col gap-4 rounded-2xl border border-gray-100 p-5 transition hover:border-red-200 hover:shadow-md sm:flex-row sm:items-center"
                        >
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#c40000] transition group-hover:bg-[#c40000] group-hover:text-white">
                            <Icon size={26} />
                          </div>

                          <div className="flex-1">
                            <span className="text-xs font-bold uppercase tracking-wide text-[#c40000]">
                              {item.tag}
                            </span>
                            <h3 className="mt-1 text-base font-bold text-gray-900">
                              {item.title}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-gray-500">
                              {item.description}
                            </p>
                          </div>

                          <span className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-[#c40000]">
                            <CircleCheck size={17} />
                            Thông tin
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <div className="rounded-xl bg-gray-50 py-12 text-center">
                      <Search size={30} className="mx-auto text-gray-300" />
                      <p className="mt-3 font-semibold text-gray-600">
                        Không tìm thấy nội dung phù hợp
                      </p>
                      <p className="mt-1 text-sm text-gray-400">
                        Cậu thử tìm bằng từ khóa khác nhé.
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-8 rounded-2xl border border-red-100 bg-red-50/70 p-5 md:p-6">
                  <div className="flex items-start gap-3">
                    <Info
                      size={21}
                      className="mt-0.5 shrink-0 text-[#c40000]"
                    />
                    <div>
                      <h3 className="font-bold text-gray-900">
                        Công khai và minh bạch thông tin
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-gray-600">
                        Thông tin chất lượng dịch vụ, quy chuẩn kỹ thuật và các
                        nội dung liên quan được công khai nhằm giúp khách hàng
                        tìm hiểu, theo dõi và sử dụng dịch vụ một cách thuận
                        tiện.
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeCategory === "coverage" && (
              <>
                <SectionHeading
                  eyebrow="Phạm vi cung cấp"
                  title="Vùng phủ dịch vụ"
                  description="Tìm hiểu thông tin về phạm vi cung cấp các dịch vụ viễn thông của Viettel."
                />

                <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#a90000] to-[#e52222] p-7 text-white md:p-9">
                  <div className="flex items-center gap-3">
                    <Signal size={30} />
                    <span className="text-sm font-bold uppercase tracking-[2px] text-white/80">
                      Kết nối mọi nơi
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-black md:text-3xl">
                    Thông tin vùng phủ mạng
                  </h3>
                  <p className="mt-4 max-w-2xl leading-7 text-white/85">
                    Thông tin phạm vi cung cấp dịch vụ giúp khách hàng tìm hiểu
                    khả năng tiếp cận các dịch vụ viễn thông tại khu vực mình
                    sinh sống và làm việc.
                  </p>
                </div>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: Smartphone,
                      title: "Mạng di động",
                      desc: "Thông tin vùng phủ dịch vụ viễn thông di động.",
                    },
                    {
                      icon: Wifi,
                      title: "Internet cố định",
                      desc: "Thông tin phạm vi cung cấp dịch vụ Internet cố định.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-gray-100 p-6 transition hover:border-red-200 hover:shadow-md"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#c40000]">
                          <Icon size={25} />
                        </div>
                        <h3 className="mt-5 font-bold text-gray-900">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-gray-500">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7 rounded-xl bg-gray-50 p-5">
                  <p className="text-sm leading-7 text-gray-600">
                    Lưu ý: Khả năng cung cấp dịch vụ thực tế có thể phụ thuộc
                    vào địa chỉ, hạ tầng và điều kiện kỹ thuật tại từng khu vực.
                    Khách hàng nên liên hệ Viettel để được kiểm tra cụ thể.
                  </p>
                </div>
              </>
            )}

            {activeCategory === "documents" && (
              <div id="documents">
                <SectionHeading
                  eyebrow="Tài liệu tham khảo"
                  title="Văn bản & biểu mẫu"
                  description="Các nhóm thông tin, quy chuẩn và biểu mẫu liên quan đến việc cung cấp, sử dụng và quản lý chất lượng dịch vụ."
                />

                <div className="grid gap-4">
                  {documentGroups.map((group, index) => {
                    const isExpanded = expandedGroup === index;

                    return (
                      <div
                        key={group.title}
                        className="overflow-hidden rounded-2xl border border-gray-200"
                      >
                        <button
                          onClick={() =>
                            setExpandedGroup(isExpanded ? -1 : index)
                          }
                          className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-gray-50"
                        >
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#c40000]">
                            <FileText size={24} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="font-bold text-gray-900">
                              {group.title}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                              {group.items.length} nội dung tham khảo
                            </p>
                          </div>

                          {isExpanded ? (
                            <ChevronUp
                              size={20}
                              className="shrink-0 text-[#c40000]"
                            />
                          ) : (
                            <ChevronDown
                              size={20}
                              className="shrink-0 text-gray-400"
                            />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="border-t border-gray-100 bg-gray-50 p-5">
                            <p className="mb-4 text-sm leading-6 text-gray-500">
                              {group.description}
                            </p>

                            <div className="grid gap-3">
                              {group.items.map((item, itemIndex) => (
                                <div
                                  key={itemIndex}
                                  className="flex items-start gap-3 rounded-xl bg-white p-4"
                                >
                                  <ClipboardCheck
                                    size={19}
                                    className="mt-0.5 shrink-0 text-[#c40000]"
                                  />
                                  <span className="flex-1 text-sm leading-6 text-gray-700">
                                    {item}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-5">
                  <div className="flex gap-3">
                    <Info
                      size={20}
                      className="mt-0.5 shrink-0 text-amber-600"
                    />
                    <p className="text-sm leading-7 text-amber-800">
                      Đây là danh mục giao diện tham khảo. Các tài liệu PDF và
                      đường dẫn tải văn bản chính thức cần được bổ sung từ nguồn
                      tài liệu của Viettel trước khi đưa website vào sử dụng
                      thực tế.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CUSTOMER SUPPORT */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-page">
          <div className="overflow-hidden rounded-3xl bg-gray-950 p-8 text-white md:p-12">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <span className="text-sm font-bold uppercase tracking-[2px] text-red-400">
                  Viettel luôn đồng hành
                </span>
                <h2 className="mt-4 text-2xl font-black md:text-4xl">
                  Cần hỗ trợ về chất lượng dịch vụ?
                </h2>
                <p className="mt-4 max-w-2xl leading-7 text-gray-400">
                  Liên hệ tổng đài chăm sóc khách hàng để được tư vấn, giải đáp
                  thắc mắc và hỗ trợ trong quá trình sử dụng dịch vụ.
                </p>
              </div>

              <a
                href="tel:18008098"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#c40000] px-8 py-4 font-bold text-white transition hover:bg-red-700"
              >
                <Headphones size={20} />
                Gọi 1800 8098
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
