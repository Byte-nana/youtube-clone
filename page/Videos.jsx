import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import VideoCard from '../src/components/VideoCard.jsx';

export default function Videos() {
  let { search } = useParams();
  const [keyword, setKeyword] = useState(search);

  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetch('/data/keyword.json')
      .then((res) => res.json())
      .then((data) => {
        const updated = data.items.map((item) => ({
          ...item,
          id: item.id.videoId,
        }));
        console.table(updated.map((item) => item.id));

        setVideos(updated);
      });
  }, []);

  return (
    <ul>
      {videos.map((video) => {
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
