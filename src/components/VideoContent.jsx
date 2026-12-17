import { useQuery } from '@tanstack/react-query';
import { getVideoDetails } from '../api/youtube.js';

export default function VideoContent() {
  const {
    isPending,
    isError,
    data: video,
  } = useQuery({ queryKey: ['details'], queryFn: getVideoDetails });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong.</p>;

  const {
    snippet: { publishedAt, title, description, channelTitle },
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
          <p>{channelTitle}</p>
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
