export interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export interface PostsResponse {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
}

export interface PostsState {
  list: Post[];
  searchResults: Post[];
  loading: boolean;
  searchLoading: boolean;
  error: string | null;
  searchError: string | null;
  hasMore: boolean;
  searchHasMore: boolean;
  currentPage: number;
  searchPage: number;
  searchQuery: string;
}