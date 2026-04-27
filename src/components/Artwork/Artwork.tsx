import { useEffect, useState } from "react";
import { useArtworkStore } from "../../store/artworkStore";
import { artistApi } from "../../api/artistApi";
import { categoryApi } from "../../api/categoryApi";

export const ArtworksPage = () => {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [artistId, setArtistId] = useState("");
  const [categoryIds, setCategoryIds] = useState<string[]>([]);
  const [image, setImage] = useState<File | null>(null);

  const [artists, setArtists] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { artworks, fetchArtworks, createArtwork, updateArtwork } = useArtworkStore();

  useEffect(() => {
    fetchArtworks();

    const loadData = async () => {
      const artistsData = await artistApi.getAll();
      const categoriesData = await categoryApi.getAll();

      setArtists(artistsData);
      setCategories(categoriesData);
    };

    loadData();
  }, [fetchArtworks]);

  const artworkList = Array.isArray(artworks) ? artworks : [];

  const toggleCategory = (id: number) => {
    const value = String(id);

    if (categoryIds.includes(value)) {
      setCategoryIds(categoryIds.filter((catId) => catId !== value));
    } else {
      setCategoryIds([...categoryIds, value]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !artistId || categoryIds.length === 0) {
      alert("Барлық өрістерді толтырыңыз");
      return;
    }

    if (!editingId && !image) {
      alert("Суретті таңдаңыз");
      return;
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("artist_id", artistId);

    categoryIds.forEach((id) => {
      formData.append("category_ids", id);
    });

    if (image) {
      formData.append("image", image);
    }

    if (editingId) {
      await updateArtwork(editingId, formData);
    } else {
      await createArtwork(formData);
    }

    setEditingId(null);
    setTitle("");
    setDescription("");
    setArtistId("");
    setCategoryIds([]);
    setImage(null);
  };
  return (
    <div className="min-h-screen bg-[#f5f1eb] p-6">
      <h1 className="mb-6 text-2xl font-semibold text-gray-800">
        Картины
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mb-8 rounded-2xl border border-[#e5ded3] bg-white p-6 shadow-sm"
      >
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Жаңа картина қосу
          </h2>
          <p className="text-sm text-gray-500">
            Ақпаратты толтырып, суретті таңдаңыз
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Картина атауы"
            className="rounded-xl border border-[#ddd3c7] bg-[#faf7f2] px-4 py-3 text-sm outline-none focus:border-[#b8aa98]"
          />

          <select
            value={artistId}
            onChange={(e) => setArtistId(e.target.value)}
            className="rounded-xl border border-[#ddd3c7] bg-[#faf7f2] px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#b8aa98]"
          >
            <option value="">Автор таңдаңыз</option>
            {artists.map((artist) => (
              <option key={artist.id} value={artist.id}>
                {artist.name}
              </option>
            ))}
          </select>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Сипаттама"
            className="min-h-24 resize-none rounded-xl border border-[#ddd3c7] bg-[#faf7f2] px-4 py-3 text-sm outline-none focus:border-[#b8aa98] md:col-span-2"
          />

          <div className="md:col-span-2">
            <p className="mb-2 text-sm font-medium text-gray-700">
              Категориялар
            </p>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const selected = categoryIds.includes(String(cat.id));

                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => toggleCategory(cat.id)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      selected
                        ? "border-[#c8bfb2] bg-[#d6cfc4] text-gray-800"
                        : "border-[#ddd3c7] bg-[#faf7f2] text-gray-600 hover:bg-[#f5f1eb]"
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#d6cfc4] bg-[#faf7f2] px-4 py-6 text-center transition hover:bg-[#f5f1eb] md:col-span-2">
            <span className="text-sm font-medium text-gray-700">
              {image ? image.name : "Суретті таңдаңыз"}
            </span>
            <span className="mt-1 text-xs text-gray-500">
              JPG, PNG немесе JPEG
            </span>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
              className="hidden"
            />
          </label>
        </div>

        <button
          type="submit"
          className="mt-5 w-full rounded-xl bg-[#d6cfc4] py-3 text-sm font-semibold text-gray-800 transition hover:bg-[#c8bfb2]"
        >
          Қосу
        </button>
      </form>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {artworkList.map((art) => (
        <ArtworkCard
          key={art.id}
          artwork={art}
          onEdit={(art: any) => {
            setEditingId(art.id);
            setTitle(art.title);
            setDescription(art.description || "");
            setArtistId(String(art.artist?.id || ""));
            setCategoryIds(
              art.categories?.map((cat: any) => String(cat.id)) || []
            );
            setImage(null);
          }}
        />
      ))}
      </div>
    </div>
  );
};

const ArtworkCard = ({ artwork, onEdit }: any) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
      <img
        src={`http://127.0.0.1:8000${artwork.img_url}`}
        alt={artwork.title}
        className="h-48 w-full object-cover"
      />

      <div className="space-y-2 p-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {artwork.title}
        </h3>

        <p className="text-sm text-gray-500">
          {artwork.artist?.name || "Автор жоқ"}
        </p>

        <div className="flex flex-wrap gap-2">
          {artwork.categories?.map((cat: any) => (
            <span
              key={cat.id}
              className="rounded-md bg-[#f1ebe3] px-2 py-1 text-xs text-gray-700"
            >
              {cat.name}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onEdit(artwork)}
          className="w-full rounded-lg bg-[#d6cfc4] py-2 text-sm font-medium text-gray-800 hover:bg-[#c8bfb2]"
        >
          Өзгерту
        </button>

        <div className="text-sm text-gray-600">
          ⭐ {artwork.avg_rating?.toFixed(1) || "0.0"}
        </div>
      </div>
    </div>
  );
};