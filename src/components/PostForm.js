import React, { useState } from 'react';
import './PostForm.css';

function PostForm({ onAddPost }) {
  const [link, setLink] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // 验证输入
    if (!link.trim()) {
      setError('请贴一个小红书链接');
      return;
    }

    if (!note.trim()) {
      setError('写一句话备注吧');
      return;
    }

    // 验证链接格式（简单检查）
    if (!isValidUrl(link)) {
      setError('请输入有效的链接');
      return;
    }

    onAddPost({ link: link.trim(), note: note.trim() });
    setLink('');
    setNote('');
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="url"
          placeholder="小红书链接"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          className="form-input"
        />
      </div>

      <div className="form-group">
        <textarea
          placeholder="一句话备注"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="form-textarea"
          maxLength={100}
          rows="2"
        />
        <span className="char-count">{note.length}/100</span>
      </div>

      {error && <div className="form-error">{error}</div>}

      <button type="submit" className="form-button">
        漂出去
      </button>
    </form>
  );
}

export default PostForm;
