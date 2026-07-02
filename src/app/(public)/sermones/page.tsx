import Image from "next/image";

interface YouTubeVideo {
  id: { videoId: string };
  snippet: {
    title: string;
    publishedAt: string;
    thumbnails: {
      high: { url: string };
    };
  };
}

async function getVideos(): Promise<YouTubeVideo[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID;

  if (!apiKey || !channelId) return [];

  const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${channelId}&part=snippet,id&order=date&maxResults=6&type=video`;

  try {
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) return [];

    const data = (await response.json()) as { items?: YouTubeVideo[] };
    return data.items ?? [];
  } catch (error) {
    console.error("Error al obtener videos de YouTube:", error);
    return [];
  }
}

export const metadata = { title: "Mensajes | MIRES" };

export default async function SermonesPage() {
  const videos = await getVideos();

  return (
    <div className="min-h-screen bg-eden-cream pt-32 text-eden-black">
      <section className="section-space px-6">
        <div className="site-container max-w-5xl text-center fade-in-up">
          <span className="mb-6 block text-xs font-bold uppercase tracking-[0.25em] text-eden-black/70">Mensajes</span>
          <h1 className="page-title mb-8">Escucha <br /> Su Palabra.</h1>
          <p className="page-description mx-auto font-light text-eden-muted">
            Explora nuestras enseñanzas más recientes. Encuentra dirección, paz y propósito para tu vida diaria.
          </p>
        </div>
      </section>

      <section className="section-space border-t border-eden-stone bg-eden-white">
        <div className="site-container">
          {!videos.length ? (
            <p role="status" className="border border-eden-stone p-12 text-center text-sm text-eden-muted">
              No fue posible cargar los mensajes en este momento. Puedes visitar nuestro canal de YouTube directamente.
            </p>
          ) : (
            <ul className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
              {videos.map((video) => (
                <li key={video.id.videoId}>
                  <a
                    href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <div className="relative mb-6 aspect-video w-full overflow-hidden bg-eden-black">
                      <Image
                        src={video.snippet.thumbnails.high.url}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                      />
                    </div>
                    <h2 className="mb-2 line-clamp-2 font-serif text-xl text-eden-black">{video.snippet.title}</h2>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-eden-black/70">
                      <time dateTime={video.snippet.publishedAt}>
                        {new Intl.DateTimeFormat("es-CL", { dateStyle: "long", timeZone: "America/Santiago" }).format(new Date(video.snippet.publishedAt))}
                      </time>
                    </p>
                    <span className="sr-only">Se abre en una pestaña nueva</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
