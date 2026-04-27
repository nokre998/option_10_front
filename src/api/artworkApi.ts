import type { Artwork } from "../types/artworks";
import { api } from "./api";

export const artworkApi = {
  getAll: async (): Promise<Artwork[]> => {
    const res = await api.get("/api/artworks/all");
    return res.data;
  },

  create: async (data: FormData): Promise<Artwork> => {
    const res = await api.post("/api/artworks/", data);
    return res.data;
  },
  
  update: async (id: number, data: FormData): Promise<Artwork> => {
    const res = await api.put(`/api/artworks/${id}`, data);
    return res.data;
  },
};