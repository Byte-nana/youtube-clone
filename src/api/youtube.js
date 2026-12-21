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
