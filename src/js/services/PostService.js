
class PostService {
  constructor() {
    this.baseURL = 'https://dummyjson.com/posts';
  }

  async getPosts() {
    const response = await fetch(`${this.baseURL}?limit=10`);

    if (!response.ok) {
      throw new Error('Could not retrieve posts');
    }

    const data = await response.json();

    return data.posts;
  }
}

export default PostService;
