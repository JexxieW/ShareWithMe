import React, { useState, useEffect } from 'react';
import './Post.css';

function Post({ post, onViewPost, onAddComment, onDeletePost }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');

  // 计算剩余时间
  useEffect(() => {
    const updateTimeLeft = () => {
      const now = new Date();
      const expiresAt = new Date(post.expiresAt);
      const diffMs = expiresAt - now;

      if (diffMs <= 0) {
        setTimeLeft('已过期');
        return;
      }

      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

      if (days > 0) {
        setTimeLeft(`${days}天${hours}小时`);
      } else if (hours > 0) {
        setTimeLeft(`${hours}小时${minutes}分钟`);
      } else {
        setTimeLeft(`${minutes}分钟`);
      }
    };

    updateTimeLeft();
    const interval = setInterval(updateTimeLeft, 60000); // 每分钟更新一次

    return () => clearInterval(interval);
  }, [post.expiresAt]);

  const handleViewPost = () => {
    onViewPost(post.id);
    setIsExpanded(true);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      onAddComment(post.id, commentText.trim());
      setCommentText('');
    }
  };

  const handleDeletePost = () => {
    if (window.confirm('确定要删除这条分享吗？')) {
      onDeletePost(post.id);
    }
  };

  const handleOpenLink = () => {
    window.open(post.link, '_blank');
    handleViewPost();
  };

  return (
    <div className="post">
      <div className="post-header">
        <div className="post-meta">
          <span className="post-views">👁️ {post.views}</span>
          <span className="post-time">⏱️ {timeLeft}</span>
        </div>
        <button
          className="post-delete"
          onClick={handleDeletePost}
          title="删除"
        >
          ✕
        </button>
      </div>

      <div className="post-content">
        <p className="post-note">{post.note}</p>
        <a
          href={post.link}
          target="_blank"
          rel="noopener noreferrer"
          className="post-link"
          onClick={(e) => {
            e.preventDefault();
            handleOpenLink();
          }}
        >
          查看小红书 →
        </a>
      </div>

      {isExpanded && (
        <div className="post-comments-section">
          <div className="comments-header">
            <h3>留言 ({post.comments.length})</h3>
          </div>

          {showComments ? (
            <div className="comments-list">
              {post.comments.length === 0 ? (
                <p className="no-comments">还没有人留言，来说点什么吧</p>
              ) : (
                post.comments.map((comment) => (
                  <div key={comment.id} className="comment">
                    <p className="comment-text">{comment.text}</p>
                    <span className="comment-time">
                      {new Date(comment.createdAt).toLocaleString('zh-CN')}
                    </span>
                  </div>
                ))
              )}
            </div>
          ) : (
            <button
              className="show-comments-btn"
              onClick={() => setShowComments(true)}
            >
              看留言
            </button>
          )}

          <form className="comment-form" onSubmit={handleAddComment}>
            <input
              type="text"
              placeholder="说点什么..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="comment-input"
              maxLength={200}
            />
            <button type="submit" className="comment-button" disabled={!commentText.trim()}>
              留言
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Post;
