import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Plus, Trash2, RefreshCw } from "lucide-react";
import { productApi } from "../api/productApi";
import { orderApi } from "../api/orderApi";
import useAuth from "../hooks/useAuth";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import Loading from "../components/ui/Loading";
const blank = {
  name: "",
  description: "",
  price: "",
  imageUrl: "",
  stock: 0,
  categoryId: "",
};
export default function AdminPage() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]),
    [orders, setOrders] = useState([]),
    [categories, setCategories] = useState([]),
    [loading, setLoading] = useState(true),
    [open, setOpen] = useState(false),
    [editing, setEditing] = useState(null),
    [form, setForm] = useState(blank);
  const load = async () => {
    setLoading(true);
    try {
      const [p, o, c] = await Promise.all([
        productApi.list({ limit: 50 }),
        orderApi.all(),
        productApi.categories(),
      ]);
      setProducts(p.data.items);
      setOrders(o.data);
      setCategories(c.data);
    } catch (e) {
      toast.error(
        e.response?.data?.message || "Không thể tải dữ liệu quản trị",
      );
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (user?.role === "admin") load();
  }, [user]);
  if (user?.role !== "admin")
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-3xl font-black">403 · Forbidden</h1>
        <p className="mt-3 text-slate-500">
          Bạn không có quyền truy cập trang quản trị.
        </p>
      </div>
    );
  const start = (p) => {
    setEditing(p?.id || null);
    setForm(
      p
        ? {
            name: p.name,
            description: p.description || "",
            price: p.price,
            imageUrl: p.imageUrl || "",
            stock: p.stock,
            categoryId: p.categoryId,
          }
        : { ...blank, categoryId: categories[0]?.id || "" },
    );
    setOpen(true);
  };
  const save = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      categoryId: Number(form.categoryId),
    };
    try {
      if (editing) await productApi.update(editing, payload);
      else await productApi.create(payload);
      toast.success("Đã lưu sản phẩm");
      setOpen(false);
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || "Không thể lưu sản phẩm");
    }
  };
  const remove = async (id) => {
    if (!confirm("Cậu có chắc muốn xóa sản phẩm này?")) return;
    try {
      await productApi.remove(id);
      toast.success("Đã xóa");
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || "Không thể xóa sản phẩm");
    }
  };
  const setStatus = async (id, status) => {
    try {
      await orderApi.updateStatus(id, status);
      toast.success("Đã cập nhật đơn hàng");
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || "Không thể cập nhật");
    }
  };
  return (
    <div className="container-page py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-viettel">
            Khu vực quản trị
          </p>
          <h1 className="mt-2 text-3xl font-black">
            Xin chào, {user.fullName}
          </h1>
        </div>
        <Button variant="outline" onClick={load}>
          <RefreshCw size={17} /> Làm mới
        </Button>
      </div>
      {loading ? (
        <Loading />
      ) : (
        <>
          <section className="mt-9 rounded-2xl border p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-black">
                Quản lý sản phẩm ({products.length})
              </h2>
              <Button onClick={() => start(null)} className="px-3 py-2 text-sm">
                <Plus size={17} />
                Thêm
              </Button>
            </div>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-3">Sản phẩm</th>
                    <th className="p-3">Danh mục</th>
                    <th className="p-3">Giá</th>
                    <th className="p-3">Tồn kho</th>
                    <th className="p-3">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id} className="border-b last:border-0">
                      <td className="p-3 font-semibold">{p.name}</td>
                      <td className="p-3">{p.categoryName}</td>
                      <td className="p-3">
                        {Number(p.price).toLocaleString("vi-VN")}₫
                      </td>
                      <td className="p-3">{p.stock}</td>
                      <td className="p-3">
                        <div className="flex gap-3">
                          <button
                            className="font-bold text-viettel"
                            onClick={() => start(p)}
                          >
                            Sửa
                          </button>
                          <button
                            onClick={() => remove(p.id)}
                            className="text-red-600"
                            aria-label="Xóa"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="mt-8 rounded-2xl border p-5 sm:p-7">
            <h2 className="text-xl font-black">
              Quản lý đơn hàng ({orders.length})
            </h2>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[800px] text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-3">Mã đơn</th>
                    <th className="p-3">Khách hàng</th>
                    <th className="p-3">Ngày đặt</th>
                    <th className="p-3">Tổng tiền</th>
                    <th className="p-3">Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b last:border-0">
                      <td className="p-3 font-bold">#{o.id}</td>
                      <td className="p-3">
                        {o.fullName}
                        <div className="text-xs text-slate-400">{o.email}</div>
                      </td>
                      <td className="p-3">
                        {new Date(o.createdAt).toLocaleDateString("vi-VN")}
                      </td>
                      <td className="p-3">
                        {Number(o.totalAmount).toLocaleString("vi-VN")}₫
                      </td>
                      <td className="p-3">
                        <select
                          value={o.status}
                          onChange={(e) => setStatus(o.id, e.target.value)}
                          className="rounded-lg border px-2 py-2"
                        >
                          <option value="pending">Chờ xác nhận</option>
                          <option value="confirmed">Đã xác nhận</option>
                          <option value="shipping">Đang giao</option>
                          <option value="completed">Hoàn tất</option>
                          <option value="cancelled">Đã hủy</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!orders.length && (
                <p className="p-6 text-center text-slate-500">
                  Chưa có đơn hàng.
                </p>
              )}
            </div>
          </section>
        </>
      )}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
      >
        <form
          onSubmit={save}
          className="grid max-h-[70vh] gap-3 overflow-y-auto"
        >
          {[
            ["name", "Tên sản phẩm", "text"],
            ["description", "Mô tả", "text"],
            ["price", "Giá (VND)", "number"],
            ["imageUrl", "URL hình ảnh", "url"],
            ["stock", "Tồn kho", "number"],
          ].map(([k, l, t]) => (
            <label key={k} className="text-sm font-semibold">
              {l}
              <input
                required={["name", "price"].includes(k)}
                type={t}
                min={t === "number" ? 0 : undefined}
                value={form[k]}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                className="mt-1 w-full rounded-xl border px-3 py-2.5 font-normal"
              />
            </label>
          ))}
          <label className="text-sm font-semibold">
            Danh mục
            <select
              required
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              className="mt-1 w-full rounded-xl border px-3 py-2.5 font-normal"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <Button className="mt-2 w-full">Lưu sản phẩm</Button>
        </form>
      </Modal>
    </div>
  );
}
