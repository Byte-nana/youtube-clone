import { useQuery } from '@tanstack/react-query';
import { getChannelAvatar, getPopularVideos } from '../api/youtube';
import VideoCard from '../components/video/VideoCard.jsx';
import ChannelAvatar from '../components/channel/ChannelAvatar.jsx';
import VideoThumbnail from '../components/video/VideoThumbnail.jsx';

export default function Home() {
  const {
    isPending,
    isError,
    data: videos,
  } = useQuery({ queryKey: ['popular'], queryFn: getPopularVideos });

  const { data: channelAvatar } = useQuery({
    queryKey: ['avatar'],
    queryFn: getChannelAvatar,
  });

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
              <VideoCard id={id}>
                <VideoThumbnail image={thumbnails.medium.url} />
                <ChannelAvatar image={channelAvatar} />
                <p>{title}</p>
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
