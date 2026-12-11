import api from "./axiosClient";
export const orderApi = {
  create: (data) => api.post("/orders", data),
  mine: () => api.get("/orders/my"),
  all: () => api.get("/orders"),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
};
