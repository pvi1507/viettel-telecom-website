import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShieldCheck, Truck } from "lucide-react";
import { productApi } from "../api/productApi";
import Loading from "../components/ui/Loading";
import { toast } from "react-toastify";
export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    productApi
      .get(id)
      .then((r) => setProduct(r.data))
      .catch(() => toast.error("Không tìm thấy sản phẩm"))
      .finally(() => setLoading(false));
  }, [id]);
  if (loading) return <Loading />;
  if (!product)
    return (
      <div className="container-page py-20 text-center">
        Không tìm thấy sản phẩm.{" "}
        <Link className="text-viettel" to="/products">
          Quay lại
        </Link>
      </div>
    );
  return (
    <div className="container-page py-12">
      <Link
        to="/products"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-viettel"
      >
        <ArrowLeft size={17} /> Tất cả sản phẩm
      </Link>
      <div className="grid gap-10 lg:grid-cols-2">
        <img
          src={product.imageUrl || "https://placehold.co/800x600?text=Viettel"}
          alt={product.name}
          className="max-h-[520px] w-full rounded-3xl bg-slate-50 object-cover"
        />
        <div className="py-3">
          <span className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-viettel">
            {product.categoryName}
          </span>
          <h1 className="mt-5 text-3xl font-black sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-5 leading-8 text-slate-600">{product.description}</p>
          <div className="mt-7 text-3xl font-black text-viettel">
            {Number(product.price).toLocaleString("vi-VN")}₫
          </div>
          <p className="mt-2 text-sm text-slate-500">
            Tình trạng:{" "}
            {product.stock > 0
              ? `Còn ${product.stock} sản phẩm`
              : "Tạm hết hàng"}
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-[#ed0039] px-6 py-3 font-bold text-white transition hover:bg-red-700 sm:w-auto"
          >
            Khám phá gói cước khác
          </Link>
          <div className="mt-8 grid gap-3 border-t pt-6 text-sm text-slate-600">
            <span className="flex gap-2">
              <ShieldCheck className="text-viettel" />
              Thông tin sản phẩm minh bạch
            </span>
            <span className="flex gap-2">
              <Truck className="text-viettel" />
              Tư vấn giao hàng và lắp đặt
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
