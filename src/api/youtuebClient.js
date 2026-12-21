const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

export class YoutubeClient {
  constructor() {
    this.baseURL = 'https://youtube.googleapis.com/youtube/v3';
  }

  async search(keyword) {
    // const search = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=30&q=${keyword}&type=video&regionCode=KR&key={}
    // `;

    const query = new URLSearchParams({
      part: 'snippet',
      maxResults: 30,
      q: keyword,
      type: 'video',
      regionCode: 'KR',
      key: API_KEY,
    });

    const res = await fetch(`${this.baseURL}/search?${query}`);
    const data = await res.json();
    const videos = data.items.map((item) => ({ ...item, id: item.videoId }));

    return videos;
  }

  async popular() {
    // const popular = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2Cstatistics&chart=mostPopular&maxResults=30&regionCode=KR&key={}

    const query = new URLSearchParams({
      part: 'snippet, statistics',
      chart: 'mostPopular',
      regionCode: 'KR',
      maxResults: 30,
      key: API_KEY,
    });

    const res = await fetch(`${this.baseURL}/videos?${query}`);
    const data = await res.json();

    return data.items;
  }

  async details(videoId) {
    // const detail = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CContentDetails%2Cstatistics&id=${videoId}&key={}
    // `;

    const qeury = new URLSearchParams({
      part: 'snippet, contentDetail, statistics',
      id: videoId,
      key: API_KEY,
    });

    const res = await fetch(`${this.baseURL}/videos?${qeury}`);
    const data = await res.json();
    return data.items[0];
  }

  async related(keyword) {
    // const related = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=25&type=video&q=${searchKeyword}key={}`;

    const query = new URLSearchParams({
      part: 'snippet',
      maxResults: 25,
      type: 'video',
      q: keyword,
      key: API_KEY,
    });

    const res = await fetch(`${this.baseURL}/search?${query}`);
    const data = await res.json();

    const videos = data.items.map((item) => ({
      ...item,
      id: item.id.videoId,
    }));

    return videos;
  }

  async channel(channelId, info) {
    // const channel = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${channelId}&key={}`;

    const query = new URLSearchParams({
      part: 'snippet, contentDetails, statistics',
      id: channelId,
      key: API_KEY,
    });

    const res = await fetch(`${this.baseURL}/channels?${query}`);
    const data = res.json();

    return info === 'avatar'
      ? data.items[0].snippet.thumbnails.medium.url
      : data.items[0];
  }
}
