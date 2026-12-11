import { useState } from "react";
import { Link } from "react-router-dom";
import bannerGioiThieu from "../assets/images/banner_gioi_thieu.png";
import {
  ArrowRight,
  ChevronRight,
  Globe2,
  Heart,
  Lightbulb,
  ShieldCheck,
  Target,
  Users,
  Rocket,
  Network,
  Compass,
  Home,
  Flag,
  TrendingUp,
} from "lucide-react";

const coreValues = [
  {
    number: "01",
    title: "Thực tiễn là tiêu chuẩn kiểm nghiệm chân lý",
    description:
      "Luôn xuất phát từ thực tiễn, lấy kết quả thực tế làm thước đo cho mọi suy nghĩ và hành động.",
    icon: Target,
  },
  {
    number: "02",
    title: "Trưởng thành qua những thách thức và thất bại",
    description:
      "Không ngại khó khăn, xem thử thách và thất bại là cơ hội để học hỏi và phát triển.",
    icon: TrendingUp,
  },
  {
    number: "03",
    title: "Thích ứng nhanh là sức mạnh cạnh tranh",
    description:
      "Chủ động thay đổi, linh hoạt thích ứng với môi trường và những xu hướng mới.",
    icon: Rocket,
  },
  {
    number: "04",
    title: "Sáng tạo là sức sống",
    description:
      "Không ngừng đổi mới tư duy, sáng tạo sản phẩm và tạo ra những giá trị khác biệt.",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Tư duy hệ thống",
    description:
      "Nhìn nhận vấn đề toàn diện, kết nối các nguồn lực để tạo nên sức mạnh tổng thể.",
    icon: Network,
  },
  {
    number: "06",
    title: "Kết hợp Đông - Tây",
    description:
      "Kết hợp những giá trị văn hóa, tư duy và phương pháp khác nhau để phát triển.",
    icon: Globe2,
  },
  {
    number: "07",
    title: "Truyền thống và cách làm của người lính",
    description:
      "Giữ vững tinh thần kỷ luật, trách nhiệm, đoàn kết và quyết tâm hoàn thành nhiệm vụ.",
    icon: ShieldCheck,
  },
  {
    number: "08",
    title: "Viettel là ngôi nhà chung",
    description:
      "Xây dựng môi trường gắn kết, nơi mỗi thành viên cùng đóng góp và phát triển.",
    icon: Home,
  },
];

const milestones = [
  {
    year: "1989",
    title: "Khởi nguồn",
    description:
      "Ngày 1/6/1989, Tổng Công ty Điện tử thiết bị thông tin được thành lập, tiền thân của Viettel.",
  },
  {
    year: "2004",
    title: "Bước vào thị trường di động",
    description:
      "Viettel chính thức cung cấp dịch vụ điện thoại di động, mở ra giai đoạn phát triển mới.",
  },
  {
    year: "2009",
    title: "Mở rộng quốc tế",
    description:
      "Viettel từng bước mở rộng hoạt động đầu tư và kinh doanh ra thị trường quốc tế.",
  },
  {
    year: "2021",
    title: "Tái định vị thương hiệu",
    description:
      "Viettel công bố nhận diện thương hiệu mới với định hướng tiên phong kiến tạo xã hội số.",
  },
  {
    year: "2026",
    title: "Tiên phong công nghệ số",
    description:
      "Tiếp tục đổi mới, phát triển công nghệ và hệ sinh thái sản phẩm, dịch vụ số.",
  },
];

export default function AboutPage() {
  const [activeValue, setActiveValue] = useState(0);

  const selectedValue = coreValues[activeValue];
  const SelectedIcon = selectedValue.icon;

  return (
    <main className="bg-white text-gray-800">
      {/* HERO */}
      <section className="relative min-h-[480px] overflow-hidden bg-gray-900 md:min-h-[570px]">
        <img
          src={bannerGioiThieu}
          alt="Tòa nhà Viettel"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Lớp phủ tối nhẹ bên trái giúp chữ nổi bật */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-transparent" />

        <div className="container-page relative z-10 flex min-h-[480px] items-center py-20 md:min-h-[570px]">
          <div className="max-w-3xl text-white">
            <div className="mb-6 flex items-center gap-2 text-sm font-medium text-white drop-shadow-lg">
              <Link to="/" className="transition hover:text-yellow-300">
                Trang chủ
              </Link>
              <ChevronRight size={15} />
              <span>Giới thiệu Viettel</span>
            </div>

            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/60 bg-black/25 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-white shadow-lg backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-yellow-300" />
              Tập đoàn Công nghiệp - Viễn thông Quân đội
            </span>

            <h1 className="text-4xl font-black leading-tight text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.65)] md:text-6xl">
              KẾT NỐI
              <br />
              TƯƠNG LAI
              <br />
              <span className="text-yellow-300 drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)]">
                KIẾN TẠO GIÁ TRỊ
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base font-medium leading-8 text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)] md:text-lg">
              Viettel không ngừng đổi mới, sáng tạo và ứng dụng công nghệ để kết
              nối con người, kiến tạo xã hội số và mang đến những giá trị tốt
              đẹp cho cộng đồng.
            </p>

            <a
              href="#about"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 font-bold text-[#c40000] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-yellow-300"
            >
              Khám phá Viettel
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
      {/* INTRODUCTION */}
      <section id="about" className="container-page py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85"
              alt="Không gian làm việc hiện đại"
              className="h-[340px] w-full rounded-2xl object-cover shadow-xl md:h-[470px]"
            />

            <div className="absolute -bottom-7 -right-3 rounded-2xl bg-[#c40000] p-6 text-white shadow-xl md:-right-7 md:p-8">
              <p className="text-4xl font-black">Viettel</p>
              <p className="mt-1 text-sm text-white/80">
                Sáng tạo vì con người
              </p>
            </div>
          </div>

          <div className="pt-5 lg:pt-0">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#c40000]">
              Về chúng tôi
            </span>

            <h2 className="mt-4 text-3xl font-black leading-tight text-gray-900 md:text-4xl">
              Hành trình kết nối
              <span className="text-[#c40000]"> mọi người</span>
            </h2>

            <div className="mt-6 space-y-5 text-base leading-8 text-gray-600">
              <p>
                Viettel là Tập đoàn Công nghiệp - Viễn thông Quân đội, hoạt động
                trong lĩnh vực viễn thông, công nghệ thông tin, công nghiệp công
                nghệ cao và các dịch vụ số.
              </p>

              <p>
                Trên hành trình phát triển, Viettel luôn lấy con người làm trung
                tâm, không ngừng đổi mới và ứng dụng công nghệ để tạo ra những
                sản phẩm, dịch vụ hữu ích cho khách hàng.
              </p>

              <p>
                Với tinh thần tiên phong và khát vọng vươn xa, Viettel hướng đến
                việc góp phần xây dựng một xã hội số hiện đại, kết nối và phát
                triển bền vững.
              </p>
            </div>

            <a
              href="#vision"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#c40000] transition hover:gap-4"
            >
              Tìm hiểu thêm
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
      {/* VISION & MISSION */}
      <section id="vision" className="bg-gray-50 py-20 md:py-24">
        <div className="container-page">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#c40000]">
              Định hướng phát triển
            </span>
            <h2 className="mt-4 text-3xl font-black text-gray-900 md:text-4xl">
              Tầm nhìn & Sứ mệnh
            </h2>
            <p className="mt-4 leading-7 text-gray-500">
              Những định hướng tạo nên bản sắc và động lực phát triển của
              Viettel trên hành trình phía trước.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <div className="group rounded-3xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl md:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-[#c40000] transition group-hover:bg-[#c40000] group-hover:text-white">
                <Compass size={32} />
              </div>

              <p className="mt-7 text-sm font-bold uppercase tracking-[2px] text-[#c40000]">
                Vision
              </p>
              <h3 className="mt-3 text-2xl font-black text-gray-900">
                Sáng tạo vì con người
              </h3>
              <p className="mt-5 leading-8 text-gray-600">
                Lấy con người làm trung tâm trong mọi hoạt động, không ngừng
                sáng tạo và đổi mới để phục vụ cuộc sống ngày càng tốt đẹp hơn.
              </p>
            </div>

            <div className="group rounded-3xl bg-[#bd0000] p-8 text-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl md:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white">
                <Flag size={32} />
              </div>

              <p className="mt-7 text-sm font-bold uppercase tracking-[2px] text-white/70">
                Mission
              </p>
              <h3 className="mt-3 text-2xl font-black">
                Tiên phong kiến tạo xã hội số
              </h3>
              <p className="mt-5 leading-8 text-white/85">
                Tiên phong xây dựng các nền tảng số, thúc đẩy ứng dụng công nghệ
                và kết nối những giá trị khác biệt để tạo nên sức mạnh tổng hòa.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* CORE VALUES */}
      <section className="container-page py-20 md:py-28">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[3px] text-[#c40000]">
            Văn hóa Viettel
          </span>
          <h2 className="mt-4 text-3xl font-black text-gray-900 md:text-4xl">
            8 Giá trị cốt lõi
          </h2>
          <p className="mt-4 leading-7 text-gray-500">
            Những giá trị định hướng nhận thức và hành động, tạo nên bản sắc văn
            hóa của người Viettel.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              const isActive = activeValue === index;

              return (
                <button
                  key={value.number}
                  onClick={() => setActiveValue(index)}
                  className={`rounded-2xl border p-5 text-left transition duration-300 ${
                    isActive
                      ? "border-[#c40000] bg-[#c40000] text-white shadow-lg"
                      : "border-gray-100 bg-gray-50 text-gray-700 hover:border-red-200 hover:bg-red-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-sm font-black ${
                        isActive ? "text-white/70" : "text-[#c40000]"
                      }`}
                    >
                      {value.number}
                    </span>
                    <Icon size={23} />
                  </div>
                  <p className="mt-5 text-sm font-bold leading-6">
                    {value.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex min-h-[330px] flex-col justify-center rounded-3xl bg-gray-50 p-8 md:p-12">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-[#c40000]">
              <SelectedIcon size={34} />
            </div>

            <span className="mt-8 text-sm font-bold uppercase tracking-[2px] text-[#c40000]">
              Giá trị {selectedValue.number}
            </span>

            <h3 className="mt-3 text-2xl font-black leading-snug text-gray-900 md:text-3xl">
              {selectedValue.title}
            </h3>

            <p className="mt-5 max-w-xl leading-8 text-gray-600">
              {selectedValue.description}
            </p>

            <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-gray-400">
              <span className="h-1 w-10 rounded-full bg-[#c40000]" />
              Văn hóa và bản sắc Viettel
            </div>
          </div>
        </div>
      </section>
      {/* HISTORY */}
      <section className="overflow-hidden bg-[#171717] py-20 text-white md:py-24">
        <div className="container-page">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-red-400">
              Dấu ấn phát triển
            </span>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              Hành trình Viettel
            </h2>
            <p className="mt-4 leading-7 text-gray-400">
              Từ những bước đi đầu tiên đến hành trình đổi mới và phát triển
              trong kỷ nguyên số.
            </p>
          </div>

          <div className="relative mx-auto max-w-4xl">
            <div className="absolute bottom-0 left-[23px] top-0 w-px bg-white/20 md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-10">
              {milestones.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col gap-5 pl-16 md:w-1/2 md:pl-0 ${
                    index % 2 === 0
                      ? "md:mr-auto md:pr-14 md:text-right"
                      : "md:ml-auto md:pl-14"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full border-4 border-[#171717] bg-[#e00000] ring-4 ring-red-500/20 ${
                      index % 2 === 0
                        ? "left-[15px] md:left-auto md:-right-[8px]"
                        : "left-[15px] md:-left-[8px]"
                    }`}
                  />

                  <div>
                    <span className="text-3xl font-black text-red-500">
                      {item.year}
                    </span>
                    <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                    <p className="mt-3 leading-7 text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* FINAL CTA */}
      <section className="relative block mb-0 overflow-hidden bg-[#c40000] py-20 md:py-24">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[50px] border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[60px] border-white/10" />

        <div className="container-page relative z-10 text-center text-white">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15">
            <Heart size={32} />
          </div>

          <h2 className="mt-7 text-3xl font-black md:text-5xl">
            Viettel - Sáng tạo vì con người
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/85">
            Cùng Viettel kết nối hôm nay, kiến tạo tương lai và lan tỏa những
            giá trị tích cực đến cộng đồng.
          </p>

          <Link
            to="/products"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-[#c40000] transition hover:-translate-y-1 hover:bg-yellow-300"
          >
            Khám phá sản phẩm
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>{" "}
    </main>
  );
}
