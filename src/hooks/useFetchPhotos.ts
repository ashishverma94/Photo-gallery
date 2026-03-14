import { useEffect, useState } from "react"

export interface Photo {
  id: string
  author: string
  width: number
  height: number
  url: string
  download_url: string
}

const IMAGES_URL = "https://picsum.photos/v2/list?limit=30"

export const useFetchPhotos = () => {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const res = await fetch(IMAGES_URL)
        if (!res.ok) {
          throw new Error("Failed to fetch photos")
        }

        const data: Photo[] = await res.json()
        setPhotos(data)
      } catch (err) {
        setError("Something went wrong")
      } finally {
        setLoading(false)
      }
    }

    fetchPhotos()
  }, [])

  return { photos, loading, error }
}