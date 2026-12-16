export async function searchVideos() {
  const res = await fetch('/data/keyword.json');
  const data = await res.json();
  const videos = data.items.map((item) => ({
    ...item,
    id: item.id.videoId,
  }));

  return videos;
}
