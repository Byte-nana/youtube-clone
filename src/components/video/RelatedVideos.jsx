import { useQuery } from '@tanstack/react-query';
import { Youtube } from '../../api/youtube.js';
import VideoCard from './VideoCard.jsx';
import VideoThumbnail from './VideoThumbnail.jsx';
import { FakeYoutube } from '../../api/fakeYoutubeClient.js';

export default function RelatedVideos() {
  const {
    isPending,
    isError,
    data: videos,
  } = useQuery({
    queryKey: ['related'],
    queryFn: () => {
      const data = new FakeYoutube();
      const youtube = new Youtube(data);
      return youtube.related();
    },
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong...</p>;

  return (
    <section>
      <ul className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-1 '>
        {videos.map((video) => {
          const {
            id,
            snippet: { title, thumbnails, channelTitle, publishTime },
          } = video;
          return (
            <li key={id}>
              <VideoCard id={id} variant='related'>
                <VideoThumbnail image={thumbnails.medium.url} />
                <div className='flex flex-col gap-2'>
                  <h2 className='line-clamp-3'>{title}</h2>
                  <p className='text-xs text-text-accent'>{channelTitle}</p>
                  <p className='text-xs text-text-accent'>{publishTime}</p>
                </div>
              </VideoCard>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
