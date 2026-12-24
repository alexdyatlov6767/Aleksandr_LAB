import React from "react";
import PostForm from "./PostForm.jsx";
import PostList from "./PostList.jsx";
import { formatDate } from "../model.js";

// Задание 2: форма и список — два независимых компонента.
export function PostsSinglePage({ posts, onAdd, onDelete }) {
  return (
    <section className="card">
      <header className="section-header"><h2>Посты</h2></header>
      <PostForm onAdd={onAdd} />
      <div className="section-heading"><h3>Все посты</h3><span>{posts.length}</span></div>
      <PostList posts={posts} onDelete={onDelete} />
    </section>
  );
}

// Задание 3: отдельные маршруты списка, добавления и просмотра.
export function PostsListPage({ posts, onDelete }) {
  return (
    <section className="card">
      <header className="section-header split">
        <h2>Список постов</h2>
        <a className="button primary" href="#/pages/add">Добавить пост</a>
      </header>
      <PostList posts={posts} onDelete={onDelete} withLinks />
    </section>
  );
}

export function PostAddPage({ onAdd }) {
  function publish(fields) {
    onAdd(fields);
    window.location.hash = "/pages/posts";
  }
  return (
    <section className="card">
      <a className="back" href="#/pages/posts">← К списку постов</a>
      <header className="section-header"><h2>Добавление поста</h2></header>
      <PostForm onAdd={publish} cancelHref="#/pages/posts" />
    </section>
  );
}

export function PostDetailPage({ post, onDelete }) {
  if (!post) return (
    <section className="card">
      <h2>Пост не найден</h2><a className="back" href="#/pages/posts">← К списку постов</a>
    </section>
  );
  return (
    <article className="card">
      <a className="back" href="#/pages/posts">← К списку постов</a>
      <header className="section-header detail-header">
        <h2>{post.title}</h2><time dateTime={post.date}>{formatDate(post.date)}</time>
      </header>
      <p className="post-text detail-text">{post.text}</p>
      <button className="danger" type="button" onClick={() => {
        onDelete(post.id);
        window.location.hash = "/pages/posts";
      }}>Удалить пост</button>
    </article>
  );
}
