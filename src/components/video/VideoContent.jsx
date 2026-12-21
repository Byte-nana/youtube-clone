import { useQuery } from '@tanstack/react-query';
import { Youtube } from '../../api/youtube.js';
import ChannelInfo from '../channel/ChannelInfo.jsx';
import { BsHandThumbsUpFill } from 'react-icons/bs';
import { FakeYoutube } from '../../api/fakeYoutubeClient.js';

export default function VideoContent() {
  const {
    isPending,
    isError,
    data: video,
  } = useQuery({
    queryKey: ['details'],
    queryFn: () => {
      const data = new FakeYoutube();
      const youtube = new Youtube(data);
      return youtube.details();
    },
  });

  const { data: channelInfo } = useQuery({
    queryKey: ['channelInfo'],
    queryFn: () => {
      const data = new FakeYoutube();
      const youtube = new Youtube(data);
      return youtube.channel();
    },
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong.</p>;

  const {
    snippet: { publishedAt, title, description },
    statistics: { likeCount, viewCount },
  } = video;

  return (
    <section>
      <iframe
        className='w-full aspect-video'
        id='video'
        src='https://www.youtube.com/embed/5754Al_1kQQ?enablejsapi=1'
      ></iframe>
      {video && (
        <article className='mt-4'>
          <h2 className='text-2xl font-semibold'>{title}</h2>
          <div className='flex items-center gap-4 my-4'>
            <ChannelInfo
              image={channelInfo.snippet.thumbnails.medium.url}
              size='40'
              title={channelInfo.snippet.title}
              subscriberCount={channelInfo.statistics.subscriberCount}
            />
            <p className='flex items-center gap-2 p-2 rounded-xl bg-bg-accent'>
              <BsHandThumbsUpFill className=' text-xl' />
              <span>{likeCount}</span>
            </p>
          </div>
          <div className='py-2 px-4 bg-bg-accent rounded-xl'>
            <div className='flex gap-2 mb-4'>
              <p>view count: {viewCount}</p>
              <p>{publishedAt}</p>
            </div>
            <p className='whitespace-pre-wrap'>{description}</p>
          </div>
        </article>
      )}
    </section>
  );
}
