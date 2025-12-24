import AsyncStorage from '@react-native-async-storage/async-storage';
import { Post } from '../features/posts/postsTypes';

const POSTS_STORAGE_KEY = '@posts_cache';
const SEARCH_STORAGE_KEY = '@search_cache';

export const storage = {
  async savePosts(posts: Post[]): Promise<void> {
    try {
      await AsyncStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    } catch (error) {
      console.error('Error saving posts:', error);
    }
  },

  async loadPosts(): Promise<Post[]> {
    try {
      const data = await AsyncStorage.getItem(POSTS_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading posts:', error);
      return [];
    }
  },

  async saveSearchResults(query: string, posts: Post[]): Promise<void> {
    try {
      const searchData = { query, posts, timestamp: Date.now() };
      await AsyncStorage.setItem(SEARCH_STORAGE_KEY, JSON.stringify(searchData));
    } catch (error) {
      console.error('Error saving search results:', error);
    }
  },

  async loadSearchResults(query: string): Promise<Post[]> {
    try {
      const data = await AsyncStorage.getItem(SEARCH_STORAGE_KEY);
      if (!data) return [];
      
      const searchData = JSON.parse(data);
      const isExpired = Date.now() - searchData.timestamp > 5 * 60 * 1000; // 5 minutes
      
      if (searchData.query === query && !isExpired) {
        return searchData.posts;
      }
      return [];
    } catch (error) {
      console.error('Error loading search results:', error);
      return [];
    }
  }
};