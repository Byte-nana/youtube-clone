export async function searchVideos() {
  const res = await fetch('/data/keyword.json');
  const data = await res.json();
  const videos = data.items.map((item) => ({
    ...item,
    id: item.id.videoId,
  }));

  return videos;
}

export async function getPopularVideos() {
  const res = await fetch('/data/popular.json');
  const data = await res.json();

  return data.items;
}

export async function getVideoDetails() {
  const res = await fetch('/data/details.json');
  const data = await res.json();

  return data.items[0];
}

export async function getRelatedVideos() {
  const res = await fetch('/data/related.json');
  const data = await res.json();
  const related = data.items.map((video) => ({
    ...video,
    id: video.id.videoId,
  }));

  return related;
}

export async function getChannelAvatar() {
  const res = await fetch('/data/channel.json');
  const data = await res.json();

  return data.items[0].snippet.thumbnails.medium.url;
}

export async function getChannelInfo() {
  const res = await fetch('/data/channel.json');
  const data = await res.json();

  return data.items[0];
}
