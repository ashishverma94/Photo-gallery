import type { Photo } from "@/hooks/useFetchPhotos";

interface Props {
  photo: Photo;
  isFavorite: boolean;
  toggleFavorite: (id: string) => void;
  search: string;
  download_url: string;
}

export default function PhotoCard({
  photo,
  isFavorite,
  toggleFavorite,
  search,
  download_url,
}: Props) {
  const highlightText = (text: string, highlight: string) => {
    if (!highlight) return text;

    const parts = text.split(new RegExp(`(${highlight})`, "gi"));

    return parts.map((part, index) =>
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span key={index} className="bg-[#f2f2a0]">
          {part}
        </span>
      ) : (
        part
      ),
    );
  };

  return (
    <div className="relative bg-white rounded-xl shadow overflow-hidden">
      <img
        src={download_url}
        alt={photo.author}
        className="w-full h-60 object-cover rounded-lg"
      />

      <button
        onClick={() => toggleFavorite(photo.id)}
        className="absolute top-2 right-2 text-4xl cursor-pointer"
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>

      <div className="p-3 space-y-1 text-sm">
        <p className="font-semibold text-center">
          {highlightText(photo.author, search)}
        </p>
      </div>

      <div className="size-10 absolute flex justify-center items-center bg-[white] font-bold top-0 left-0 rounded-xl text-gray-500">
        {parseInt(photo.id) + 1}
      </div>
      <div className="size-4 rounded-xl shadow-[-7px_-7px_white] bg-transparent absolute z-10 top-0 left-10"></div>
      <div className="size-4 rounded-xl shadow-[-7px_-7px_white] bg-transparent absolute z-10 top-10"></div>
    </div>
  );
}
