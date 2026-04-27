import { api } from "./api";

export const artistApi = {
  getAll: async () => {
    const res = await api.get("/api/artworks/artists");
    return res.data;
  },
};