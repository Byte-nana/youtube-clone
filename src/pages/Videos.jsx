import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';
import VideoCard from '../components/VideoCard.jsx';
import { searchVideos } from '../api/youtube.js';

export default function Videos() {
  let { search } = useParams();
  const [keyword, setKeyword] = useState(search);

  const {
    isPending,
    isError,
    data: videos,
  } = useQuery({
    queryKey: ['videos'],
    queryFn: searchVideos,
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
              <VideoCard id={id} image={thumbnails.medium.url} title={title}>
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
