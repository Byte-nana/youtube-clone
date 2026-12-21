export class FakeYoutube {
  async search() {
    const res = await fetch('/data/keyword.json');
    const data = await res.json();
    const videos = data.items.map((item) => ({
      ...item,
      id: item.id.videoId,
    }));

    return videos;
  }

  async popular() {
    const res = await fetch('/data/popular.json');
    const data = await res.json();

    return data.items;
  }

  async details() {
    const res = await fetch('/data/details.json');
    const data = await res.json();

    return data.items[0];
  }

  async related() {
    const res = await fetch('/data/related.json');
    const data = await res.json();
    const related = data.items.map((video) => ({
      ...video,
      id: video.id.videoId,
    }));

    return related;
  }

  async avatar() {
    const res = await fetch('/data/channel.json');
    const data = await res.json();

    return data.items[0].snippet.thumbnails.medium.url;
  }

  async channel() {
    const res = await fetch('/data/channel.json');
    const data = await res.json();

    return data.items[0];
  }
}
