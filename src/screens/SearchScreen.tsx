import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  TextInput,
  StyleSheet,
  Text,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  searchPosts,
  setSearchQuery,
  resetSearch,
  clearError,
} from '../features/posts/postsSlice';
import { RootState, AppDispatch } from '../app/store';
import { RootStackParamList } from '../navigation/AppNavigator';
import PostItem from '../components/PostItem';
import Loader from '../components/Loader';
import { debounce } from '../utils/debounce';

type SearchScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Search'
>;

interface Props {
  navigation: SearchScreenNavigationProp;
}

export default function SearchScreen({ navigation }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const {
    searchResults,
    searchLoading,
    searchHasMore,
    searchError,
    searchQuery,
  } = useSelector((state: RootState) => state.posts);
  const [localQuery, setLocalQuery] = useState(searchQuery);

  const debouncedSearch = useMemo(
    () =>
      debounce((query: string) => {
        dispatch(setSearchQuery(query));
        if (query.trim()) {
          dispatch(searchPosts(query));
        }
      }, 500),
    [dispatch],
  );

  useEffect(() => {
    if (searchError) {
      Alert.alert('Search Error', searchError, [
        { text: 'OK', onPress: () => dispatch(clearError()) },
      ]);
    }
  }, [searchError, dispatch]);

  useEffect(() => {
    return () => {
      // Clean up search when leaving screen
      dispatch(resetSearch());
    };
  }, [dispatch]);

  const handleSearchChange = useCallback(
    (text: string) => {
      setLocalQuery(text);
      debouncedSearch(text);
    },
    [debouncedSearch],
  );

  const handleLoadMore = useCallback(() => {
    if (searchHasMore && !searchLoading && searchQuery.trim()) {
      dispatch(searchPosts(searchQuery));
    }
  }, [searchHasMore, searchLoading, searchQuery, dispatch]);

  const renderFooter = () => {
    if (!searchLoading) return null;
    return (
      <View style={styles.footer}>
        <Loader text="Searching..." size="small" />
      </View>
    );
  };

  const renderEmpty = () => {
    if (searchLoading && searchResults.length === 0) {
      return <Loader text="Searching posts..." />;
    }

    if (!localQuery.trim()) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Enter a search term to find posts
          </Text>
        </View>
      );
    }

    if (searchResults.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No posts found for "{searchQuery}"
          </Text>
        </View>
      );
    }

    return null;
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search posts..."
          value={localQuery}
          onChangeText={handleSearchChange}
          autoFocus
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
      </View>

      <FlatList
        data={searchResults}
        keyExtractor={item => `search-${item.id}`}
        renderItem={({ item }) => (
          <PostItem
            post={item}
            onPress={() => navigation.navigate('Details', { post: item })}
          />
        )}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          searchResults.length === 0 ? styles.emptyList : styles.listContainer
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  searchInput: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  footer: {
    paddingVertical: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  emptyList: {
    flex: 1,
  },
  listContainer: {
    paddingBottom: 20,
  },
});
