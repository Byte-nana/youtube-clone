import { useQuery } from '@tanstack/react-query';
import { getPopularVideos } from '../api/youtube';
import VideoCard from '../components/VideoCard.jsx';

export default function Home() {
  const {
    isPending,
    isError,
    data: videos,
  } = useQuery({ queryKey: ['popular'], queryFn: getPopularVideos });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong.... </p>;

  return (
    <ul>
      {videos &&
        videos.map((video) => {
          const {
            id,
            snippet: { publishedAt, title, thumbnails, channelTitle },
            statistics: { viewCount },
          } = video;
          return (
            <li key={id}>
              <VideoCard id={id} image={thumbnails.medium.url} title={title}>
                <p>{channelTitle}</p>
                <p>{viewCount}</p>
                <p>{publishedAt}</p>
              </VideoCard>
            </li>
          );
        })}
    </ul>
  );
}
