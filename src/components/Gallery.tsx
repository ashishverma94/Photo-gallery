import { useReducer, useState, useEffect, useMemo, useCallback } from "react";
import { useFetchPhotos } from "../hooks/useFetchPhotos";
import PhotoCard from "./PhotoCard";
import { favoritesReducer } from "@/reducers/favouritesReducer";
import SearchBar from "./SearchInput";

export default function Gallery() {
  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [favorites, dispatch] = useReducer(favoritesReducer, [], () => {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const handleSearch = useCallback((value: string) => {
    setSearch(value);
  }, []);

  const toggleFavorite = (id: string) => {
    dispatch({ type: "TOGGLE", payload: id });
  };

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase()),
    );
  }, [photos, search]);

  if (loading)
    return (
      <div className="flex justify-center mt-20">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );

  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <SearchBar value={search} onChange={handleSearch}  />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPhotos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            search={search}
            isFavorite={favorites.includes(photo.id)}
            toggleFavorite={toggleFavorite}
            download_url={photo.download_url}
          />
        ))}
      </div>
    </div>
  );
}
