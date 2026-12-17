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
