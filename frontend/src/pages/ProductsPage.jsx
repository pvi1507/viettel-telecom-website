import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, RefreshCw } from "lucide-react";

import { productApi } from "../api/productApi";
import ProductCard from "../components/product/ProductCard";
import Loading from "../components/ui/Loading";

const tabs = [
  { label: "Gói cước 4G/5G", value: "4G5G" },
  { label: "Gói cước 5G", value: "5G" },
  { label: "Gói cước Hot", value: "HOT" },
  { label: "Gói cước Dcom", value: "DCOM" },
  { label: "Gói Roaming", value: "ROAMING" },
];

const filters = [
  { label: "Tất cả", value: "ALL" },
  { label: "Khác", value: "OTHER" },
  { label: "30 ngày", value: "30D" },
  { label: "Dài ngày", value: "LONG" },
];

const sections = [
  { label: "GÓI KHÁC", value: "OTHER" },
  { label: "GÓI 30 NGÀY", value: "30D" },
  { label: "GÓI DÀI NGÀY", value: "LONG" },
];

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  const [activeTab, setActiveTab] = useState("4G5G");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [sortPrice, setSortPrice] = useState("default");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Tải dữ liệu
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await productApi.list({
        page: 1,
        limit: 50,
      });

      setProducts(response.data.items || []);
    } catch (err) {
      console.error("Lỗi tải sản phẩm:", err);
      setError("Không thể tải danh sách gói cước.");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Lọc và sắp xếp
  const packageProducts = useMemo(() => {
    let result = products.filter(
      (product) => product.isPackage === true || product.isPackage === 1,
    );

    // Lọc theo loại gói
    if (activeTab === "4G5G") {
      result = result.filter((product) =>
        ["4G5G", "5G"].includes(product.packageType),
      );
    } else {
      result = result.filter((product) => product.packageType === activeTab);
    }

    // Lọc theo thời hạn
    if (activeFilter !== "ALL") {
      result = result.filter(
        (product) => product.packageGroup === activeFilter,
      );
    }

    // Sắp xếp giá
    result = [...result];

    if (sortPrice === "asc") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortPrice === "desc") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else {
      result.sort((a, b) => Number(a.displayOrder) - Number(b.displayOrder));
    }

    return result;
  }, [products, activeTab, activeFilter, sortPrice]);

  // Lấy sản phẩm theo nhóm
  const getProductsByGroup = (group) => {
    return packageProducts.filter((product) => product.packageGroup === group);
  };

  // Đổi tab
  const handleTabChange = (value) => {
    setActiveTab(value);
    setActiveFilter("ALL");
    setSortPrice("default");
  };

  // Đổi bộ lọc
  const handleFilterChange = (value) => {
    setActiveFilter(value);
  };

  // Sắp xếp giá
  const handleSortPrice = () => {
    setSortPrice((current) => {
      if (current === "default") return "asc";
      if (current === "asc") return "desc";
      return "default";
    });
  };

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      {/* THANH TAB VÀ BỘ LỌC */}
      <div className="sticky top-0 z-40 bg-[#f1f1f1] shadow-sm">
        <div className="mx-auto max-w-[1150px] px-4">
          {/* TABS */}
          <div className="flex justify-center overflow-x-auto border-b border-gray-400">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => handleTabChange(tab.value)}
                className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm transition-all duration-300 ${
                  activeTab === tab.value
                    ? "border-[#ed0039] font-bold text-gray-900"
                    : "border-transparent text-gray-700 hover:border-[#ed0039] hover:text-[#ed0039]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* FILTER */}
          <div className="flex flex-wrap justify-center gap-2 py-2">
            <button
              onClick={handleSortPrice}
              className="flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold shadow-sm transition hover:text-[#ed0039]"
            >
              Giá
              {sortPrice === "desc" ? (
                <ChevronDown size={13} />
              ) : (
                <ChevronUp size={13} />
              )}
            </button>

            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => handleFilterChange(filter.value)}
                className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs transition-all duration-200 ${
                  activeFilter === filter.value
                    ? "border-[#ed0039] bg-white font-bold text-[#ed0039]"
                    : "border-transparent bg-white text-gray-700 hover:border-[#ed0039]"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* DANH SÁCH GÓI CƯỚC */}
      <main className="mx-auto max-w-[1150px]">
        {/* LOADING */}
        {loading && (
          <div className="py-20">
            <Loading />
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="mx-4 my-10 rounded-xl bg-red-50 p-6 text-center text-red-600">
            <p>{error}</p>

            <button
              onClick={fetchProducts}
              className="mt-4 inline-flex items-center gap-2 font-bold"
            >
              <RefreshCw size={16} />
              Thử lại
            </button>
          </div>
        )}

        {/* EMPTY */}
        {!loading && !error && packageProducts.length === 0 && (
          <div className="px-4 py-24 text-center">
            <div className="text-5xl">📱</div>

            <h2 className="mt-4 text-xl font-bold text-gray-800">
              Chưa có gói cước phù hợp
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Vui lòng chọn loại gói cước khác.
            </p>
          </div>
        )}

        {/* CÁC NHÓM GÓI */}
        {!loading &&
          !error &&
          packageProducts.length > 0 &&
          sections.map((section, index) => {
            const items = getProductsByGroup(section.value);

            if (items.length === 0) return null;

            return (
              <section
                key={section.value}
                className={`px-4 py-6 sm:px-6 ${
                  section.value === "30D"
                    ? "bg-[linear-gradient(120deg,#f4f4f4,#ededed,#f8f8f8)]"
                    : "bg-[#f8f8f8]"
                }`}
              >
                {/* TIÊU ĐỀ NHÓM */}
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="text-base font-black text-gray-900 sm:text-lg">
                    {section.label}
                  </h2>

                  {activeFilter === "ALL" && (
                    <button
                      onClick={() => setActiveFilter(section.value)}
                      className="text-sm font-semibold text-gray-800 transition hover:text-[#ed0039]"
                    >
                      Xem tất cả
                      <span className="ml-1 text-[#ed0039]">›</span>
                    </button>
                  )}
                </div>

                {/* CARD */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            );
          })}
      </main>
    </div>
  );
}
