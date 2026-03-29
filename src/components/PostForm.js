import React, { useState } from 'react';
import './PostForm.css';

function PostForm({ onAddPost }) {
  const [link, setLink] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const extractUrl = (text) => {
    // 从文本中提取 http 或 https 开头的链接
    const urlPattern = /(https?:\/\/[^\s]+)/g;
    const matches = text.match(urlPattern);
    if (matches) {
      return matches[0]; // 返回第一个找到的链接
    }
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // 验证输入
    if (!link.trim()) {
      setError('请贴一个小红书链接');
      return;
    }

    // 尝试从输入文本中提取链接
    const extractedUrl = extractUrl(link);
    if (!extractedUrl) {
      setError('看起来没有找到链接，请检查粘贴的内容');
      return;
    }

    onAddPost({ link: extractedUrl, note: note.trim() });
    setLink('');
    setNote('');
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          placeholder="粘贴小红书链接或分享文本（会自动提取链接）"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          className="form-input"
        />
      </div>

      <div className="form-group">
        <textarea
          placeholder="一句话备注（可选）"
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
        分享出去
      </button>
    </form>
  );
}

export default PostForm;
