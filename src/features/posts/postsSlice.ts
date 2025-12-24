import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { PostsState } from './postsTypes';
import { postsApi } from '../../api/postsApi';
import { storage } from '../../utils/storage';

const initialState: PostsState = {
  list: [],
  searchResults: [],
  loading: false,
  searchLoading: false,
  error: null,
  searchError: null,
  hasMore: true,
  searchHasMore: true,
  currentPage: 0,
  searchPage: 0,
  searchQuery: '',
};

export const loadPosts = createAsyncThunk(
  'posts/loadPosts',
  async (_, { getState }) => {
    const state = getState() as { posts: PostsState };
    const response = await postsApi.fetchPosts(state.posts.currentPage);
    
    // Save to local storage
    const allPosts = state.posts.currentPage === 0 
      ? response.posts 
      : [...state.posts.list, ...response.posts];
    await storage.savePosts(allPosts);
    
    return response;
  }
);

export const searchPosts = createAsyncThunk(
  'posts/searchPosts',
  async (query: string, { getState }) => {
    const state = getState() as { posts: PostsState };
    
    // Check cache first for new searches
    if (state.posts.searchPage === 0) {
      const cachedResults = await storage.loadSearchResults(query);
      if (cachedResults.length > 0) {
        return { posts: cachedResults, total: cachedResults.length, skip: 0, limit: 20 };
      }
    }
    
    const response = await postsApi.searchPosts(query, state.posts.searchPage);
    
    // Save to cache for new searches
    if (state.posts.searchPage === 0) {
      await storage.saveSearchResults(query, response.posts);
    }
    
    return response;
  }
);

export const loadCachedPosts = createAsyncThunk(
  'posts/loadCachedPosts',
  async () => {
    return await storage.loadPosts();
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      if (!action.payload.trim()) {
        state.searchResults = [];
        state.searchPage = 0;
        state.searchHasMore = true;
        state.searchError = null;
      }
    },
    resetSearch: (state) => {
      state.searchResults = [];
      state.searchPage = 0;
      state.searchHasMore = true;
      state.searchError = null;
      state.searchQuery = '';
    },
    clearError: (state) => {
      state.error = null;
      state.searchError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Load posts
      .addCase(loadPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadPosts.fulfilled, (state, action) => {
        state.loading = false;
        const { posts, total } = action.payload;
        
        if (state.currentPage === 0) {
          state.list = posts;
        } else {
          state.list = [...state.list, ...posts];
        }
        
        state.currentPage += 1;
        state.hasMore = state.list.length < total;
      })
      .addCase(loadPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load posts';
      })
      
      // Search posts
      .addCase(searchPosts.pending, (state) => {
        state.searchLoading = true;
        state.searchError = null;
      })
      .addCase(searchPosts.fulfilled, (state, action) => {
        state.searchLoading = false;
        const { posts, total } = action.payload;
        
        if (state.searchPage === 0) {
          state.searchResults = posts;
        } else {
          state.searchResults = [...state.searchResults, ...posts];
        }
        
        state.searchPage += 1;
        state.searchHasMore = state.searchResults.length < total;
      })
      .addCase(searchPosts.rejected, (state, action) => {
        state.searchLoading = false;
        state.searchError = action.error.message || 'Search failed';
      })
      
      // Load cached posts
      .addCase(loadCachedPosts.fulfilled, (state, action) => {
        if (action.payload.length > 0) {
          state.list = action.payload;
        }
      });
  },
});

export const { setSearchQuery, resetSearch, clearError } = postsSlice.actions;
export default postsSlice.reducer;