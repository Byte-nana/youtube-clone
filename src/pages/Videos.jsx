import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';
import VideoCard from '../components/Video/VideoCard.jsx';
import { searchVideos } from '../api/youtube.js';
import VideoThumbnail from '../components/Video/VideoThumbnail.jsx';
import ChannelInfo from '../components/channel/ChannelInfo.jsx';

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
              <VideoCard id={id}>
                <VideoThumbnail image={thumbnails.medium.url} />
                <p>{title}</p>
                <p>{publishTime}</p>
                {/* <ChannelInfo /> */}
                <p>{description}</p>
              </VideoCard>
            </li>
          );
        })}
    </ul>
  );
}
