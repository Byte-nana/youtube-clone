import { useQuery } from '@tanstack/react-query';
import { getRelatedVideos } from '../../api/youtube.js';
import VideoCard from './VideoCard.jsx';
import VideoThumbnail from './VideoThumbnail.jsx';

export default function RelatedVideos() {
  const {
    isPending,
    isError,
    data: videos,
  } = useQuery({ queryKey: ['related'], queryFn: getRelatedVideos });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong...</p>;

  return (
    <section>
      <ul>
        {videos.map((video) => {
          const {
            id,
            snippet: { title, thumbnails, channelTitle, publishTime },
          } = video;
          return (
            <li key={id}>
              <VideoCard id={id}>
                <VideoThumbnail image={thumbnails.medium.url} />
                <p>{title}</p>
                <p>{channelTitle}</p>
                <p>{publishTime}</p>
              </VideoCard>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
