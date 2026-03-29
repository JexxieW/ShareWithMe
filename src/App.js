import React, { useState, useEffect } from 'react';
import './App.css';
import Post from './components/Post';
import PostForm from './components/PostForm';

function App() {
  const [posts, setPosts] = useState([]);

  // 从 localStorage 加载数据
  useEffect(() => {
    const savedPosts = localStorage.getItem('shareWithMePosts');
    if (savedPosts) {
      try {
        setPosts(JSON.parse(savedPosts));
      } catch (error) {
        console.error('Failed to load posts:', error);
      }
    }
  }, []);

  // 保存数据到 localStorage
  useEffect(() => {
    localStorage.setItem('shareWithMePosts', JSON.stringify(posts));
  }, [posts]);

  // 添加新帖子
  const handleAddPost = (newPost) => {
    const post = {
      id: Date.now(),
      link: newPost.link,
      note: newPost.note,
      views: 0,
      comments: [],
      createdAt: new Date(),
      expiresAt: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000), // 7天后
    };
    setPosts([post, ...posts]);
  };

  // 更新浏览次数
  const handleViewPost = (postId) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, views: post.views + 1 } : post
      )
    );
  };

  // 添加评论
  const handleAddComment = (postId, comment) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: Date.now(),
                  text: comment,
                  createdAt: new Date(),
                },
              ],
            }
          : post
      )
    );
  };

  // 删除帖子
  const handleDeletePost = (postId) => {
    setPosts(posts.filter((post) => post.id !== postId));
  };

  // 过滤过期的帖子
  const activePosts = posts.filter((post) => new Date() < new Date(post.expiresAt));

  return (
    <div className="App">
      <header className="app-header">
        <h1>ShareWithMe</h1>
        <p>低压力分享，有人回应就够了</p>
      </header>

      <main className="app-main">
        <PostForm onAddPost={handleAddPost} />

        <div className="posts-container">
          {activePosts.length === 0 ? (
            <div className="empty-state">
              <p>还没有分享呢，来发第一个吧～</p>
            </div>
          ) : (
            activePosts.map((post) => (
              <Post
                key={post.id}
                post={post}
                onViewPost={handleViewPost}
                onAddComment={handleAddComment}
                onDeletePost={handleDeletePost}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
