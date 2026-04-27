import { api } from "./api";

export const categoryApi = {
  getAll: async () => {
    const res = await api.get("/api/artworks/categories");
    return res.data;
  },
};