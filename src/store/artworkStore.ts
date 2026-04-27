import { create } from "zustand";
import { artworkApi } from "../api/artworkApi";
import type { Artwork } from "../types/artworks";

interface ArtworkState {
  artworks: Artwork[];
  isLoading: boolean;
  error: string | null;
  fetchArtworks: () => Promise<void>;
  createArtwork: (data: FormData) => Promise<void>;
  updateArtwork: (id: number, data: FormData) => Promise<void>;
}

export const useArtworkStore = create<ArtworkState>((set) => ({
  artworks: [],
  isLoading: false,
  error: null,

  fetchArtworks: async () => {
    try {
      set({ isLoading: true, error: null });

      const data = await artworkApi.getAll();

      set({ artworks: data, isLoading: false });
    } catch (err: any) {
      set({
        error: err?.message || "Ошибка загрузки",
        isLoading: false,
      });
    }
  },

  createArtwork: async (data: FormData) => {
    try {
      set({ isLoading: true, error: null });

      await artworkApi.create(data);
      const artworks = await artworkApi.getAll();

      set({ artworks, isLoading: false });
    } catch (err: any) {
      set({
        error: err?.message || "Ошибка добавления",
        isLoading: false,
      });
    }
  },

  updateArtwork: async (id: number, data: FormData) => {
    try {
      set({ isLoading: true, error: null });

      await artworkApi.update(id, data);
      const artworks = await artworkApi.getAll();

      set({ artworks, isLoading: false });
    } catch (err: any) {
      set({
        error: err?.message || "Ошибка обновления",
        isLoading: false,
      });
    }
  },
}));