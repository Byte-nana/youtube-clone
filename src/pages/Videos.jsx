import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';
import VideoCard from '../components/VideoCard.jsx';

export default function Videos() {
  let { search } = useParams();
  const [keyword, setKeyword] = useState(search);

  const {
    isPending,
    isError,
    data: videos,
  } = useQuery({
    queryKey: ['videos'],
    queryFn: async () => {
      const res = await fetch('/data/keyword.json');
      const data = await res.json();
      const videos = data.items.map((item) => ({
        ...item,
        id: item.id.videoId,
      }));

      return videos;
    },
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong.... </p>;

  return (
    <ul>
      {videos &&
        videos.map((video) => {
          const {
            id,
            snippet: {
              thumbnails,
              title,
              description,
              channelTitle,
              publishTime,
            },
          } = video;
          return (
            <li key={id}>
              <VideoCard image={thumbnails.medium.url} title={title}>
                <p>{publishTime}</p>
                <p>{channelTitle}</p>
                <p>{description}</p>
              </VideoCard>
            </li>
          );
        })}
    </ul>
  );
}
