
class UserService {
  constructor() {
    this.baseURL = 'https://randomuser.me/api/';
  }

  async getUser() {
    const response = await fetch(this.baseURL);

    if (!response.ok) {
      throw new Error('Could not retrieve user');
    }

    const data = await response.json();

    return data.results[0];
  }
}

export default UserService;
