import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';
import VideoCard from '../components/video/VideoCard.jsx';
import { Youtube } from '../api/youtube.js';
import VideoThumbnail from '../components/video/VideoThumbnail.jsx';
import ChannelInfo from '../components/channel/ChannelInfo.jsx';
import { FakeYoutube } from '../api/fakeYoutubeClient.js';

export default function Videos() {
  let { search } = useParams();
  const [keyword, setKeyword] = useState(search);

  const {
    isPending,
    isError,
    data: videos,
  } = useQuery({
    queryKey: ['videos'],
    queryFn: () => {
      const data = new FakeYoutube();
      const youtube = new Youtube(data);
      return youtube.search();
    },
  });

  const { data: channelAvatar } = useQuery({
    queryKey: ['avatar'],
    queryFn: () => {
      const data = new FakeYoutube();
      const youtube = new Youtube(data);
      return youtube.avatar();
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
              <VideoCard id={id} variant='search'>
                <VideoThumbnail image={thumbnails.medium.url} />
                <div className='text-text-accent'>
                  <h2 className='text-white text-lg line-clamp-2'>{title}</h2>
                  <p className='mb-4 text-sm'>{publishTime}</p>
                  <ChannelInfo
                    image={channelAvatar}
                    size='30'
                    title={channelTitle}
                    variant='search'
                  />
                  <p className='mt-4 text-sm line-clamp-2'>{description}</p>
                </div>
              </VideoCard>
            </li>
          );
        })}
    </ul>
  );
}
