import React, { useEffect } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loadPosts } from '../features/posts/postsSlice';
import { RootState } from '../app/store';
import PostItem from '../components/PostItem';

export default function HomeScreen({ navigation }: any) {
  const dispatch = useDispatch<any>();
  const { list, loading, hasMore } = useSelector((s: RootState) => s.posts);

  useEffect(() => {
    dispatch(loadPosts());
  }, []);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          style={styles.searchButton}
          onPress={() => navigation.navigate('Search')}
        >
          <Text style={styles.searchIcon}>🔍</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={list}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <PostItem
            post={item}
            onPress={() => navigation.navigate('Details', { post: item })}
          />
        )}
        onEndReached={() => hasMore && !loading && dispatch(loadPosts())}
        onEndReachedThreshold={0.5}
        ListFooterComponent={loading ? <Text style={styles.loadingText}>Loading...</Text> : null}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchButton: {
    padding: 8,
    marginRight: 8,
  },
  searchIcon: {
    fontSize: 18,
  },
  listContainer: {
    paddingBottom: 20,
  },
  loadingText: {
    textAlign: 'center',
    padding: 20,
    fontSize: 16,
    color: '#666',
  },
});