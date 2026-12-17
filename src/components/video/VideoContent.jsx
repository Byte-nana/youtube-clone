import { useQuery } from '@tanstack/react-query';
import { getChannelInfo, getVideoDetails } from '../../api/youtube.js';
import ChannelInfo from '../channel/ChannelInfo.jsx';

export default function VideoContent() {
  const {
    isPending,
    isError,
    data: video,
  } = useQuery({ queryKey: ['details'], queryFn: getVideoDetails });

  const { data: channelInfo } = useQuery({
    queryKey: ['channelInfo'],
    queryFn: getChannelInfo,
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
        id='video'
        width='640'
        height='360'
        src='https://www.youtube.com/embed/5754Al_1kQQ?enablejsapi=1'
      ></iframe>
      {video && (
        <article>
          <h2>{title}</h2>
          <ChannelInfo
            image={channelInfo.snippet.thumbnails.medium.url}
            title={channelInfo.snippet.title}
            subscriberCount={channelInfo.statistics.subscriberCount}
          />
          <p>like: {likeCount}</p>
          <div>
            <p>view count: {viewCount}</p>
            <p>{publishedAt}</p>
            <p>{description}</p>
          </div>
        </article>
      )}
    </section>
  );
}
