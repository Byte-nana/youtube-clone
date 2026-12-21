export class Youtube {
  constructor(client) {
    this.client = client;
  }

  search() {
    return this.client.search();
  }

  popular() {
    return this.client.popular();
  }

  details() {
    return this.client.details();
  }

  related() {
    return this.client.related();
  }

  avatar() {
    return this.client.avatar();
  }

  channel() {
    return this.client.channel();
  }
}

// const popular = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2Cstatistics&chart=mostPopular&maxResults=30&regionCode=KR&key={}
// `;

// const search = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=30&q=${keyword}&type=video&regionCode=KR&key={}
// `;

// const detail = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CContentDetails%2Cstatistics&id=${videoId}&key={}
// `;

// const related = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=25&type=video&q=${searchKeyword}key={}`;

// const channel = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${channelId}&key={}`;
