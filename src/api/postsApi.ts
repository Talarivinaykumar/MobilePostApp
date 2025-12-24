import { PostsResponse } from '../features/posts/postsTypes';

const BASE_URL = 'https://dummyjson.com';
const POSTS_PER_PAGE = 20;

export const postsApi = {
  async fetchPosts(page: number = 0): Promise<PostsResponse> {
    const skip = page * POSTS_PER_PAGE;
    const response = await fetch(`${BASE_URL}/posts?limit=${POSTS_PER_PAGE}&skip=${skip}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  },

  async searchPosts(query: string, page: number = 0): Promise<PostsResponse> {
    const skip = page * POSTS_PER_PAGE;
    const response = await fetch(`${BASE_URL}/posts/search?q=${encodeURIComponent(query)}&limit=${POSTS_PER_PAGE}&skip=${skip}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  }
};