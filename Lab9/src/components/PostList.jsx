import React from "react";
import { formatDate } from "../model.js";

export default function PostList({ posts, onDelete, withLinks = false }) {
  if (posts.length === 0) return <p className="empty post-empty">Постов пока нет.</p>;

  return (
    <ul className="post-list">
      {posts.map(post => (
        <li key={post.id} className="post">
          <article>
            <header className="post-header">
              <h3>{withLinks ? <a href={"#/pages/post/" + encodeURIComponent(post.id)}>{post.title}</a> : post.title}</h3>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </header>
            <p className="post-text">{withLinks && post.text.length > 180 ? post.text.slice(0, 180) + "…" : post.text}</p>
            <div className="row-actions">
              {withLinks && <a className="button secondary small" href={"#/pages/post/" + encodeURIComponent(post.id)}>Читать</a>}
              <button type="button" className="danger small" onClick={() => onDelete(post.id)}
                aria-label={"Удалить пост " + post.title}>Удалить</button>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
