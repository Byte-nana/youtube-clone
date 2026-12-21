import { useQuery } from '@tanstack/react-query';
import { YoutubeChannel, YoutubeVideos } from '../api/youtube.js';
import VideoCard from '../components/video/VideoCard.jsx';
import ChannelAvatar from '../components/channel/ChannelAvatar.jsx';
import VideoThumbnail from '../components/video/VideoThumbnail.jsx';

export default function Home() {
  const {
    isPending,
    isError,
    data: videos,
  } = useQuery({
    queryKey: ['popular'],
    queryFn: () => {
      const youtube = new YoutubeVideos();
      return youtube.popular();
    },
  });

  const { data: channelAvatar } = useQuery({
    queryKey: ['avatar'],
    queryFn: () => {
      const youtubeChannel = new YoutubeChannel();
      return youtubeChannel.avatar();
    },
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong.... </p>;

  return (
    <ul className='w-full inline-grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
      {videos &&
        videos.map((video) => {
          const {
            id,
            snippet: { publishedAt, title, thumbnails, channelTitle },
            statistics: { viewCount },
          } = video;
          return (
            <li key={id} className='w-full'>
              <VideoCard id={id} variant='home'>
                <VideoThumbnail image={thumbnails.medium.url} />
                <div className='flex  gap-x-4'>
                  <ChannelAvatar image={channelAvatar} size='40' />
                  <div className='flex-auto'>
                    <h2 className='text-lg font-semibold'>{title}</h2>
                    <div className='flex gap-x-2 text-text-accent'>
                      <p>{channelTitle}</p>
                      <p>{viewCount}</p>
                      <p>{publishedAt}</p>
                    </div>
                  </div>
                </div>
              </VideoCard>
            </li>
          );
        })}
    </ul>
  );
}
