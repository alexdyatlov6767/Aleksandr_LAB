import React from "react";
import ProductCalculator from "./components/ProductCalculator.jsx";
import { PostsSinglePage, PostsListPage, PostAddPage, PostDetailPage } from "./components/Posts.jsx";
import { useDispatch, useSelector } from "react-redux";
import { createId } from "./model.js";
import { useHashRoute } from "./hooks.js";
import { postPublished, postRemoved, selectPosts, selectPostById } from "./store/postsSlice.js";

export default function AppComponent() {
  const route = useHashRoute();
  const dispatch = useDispatch();
  const posts = useSelector(selectPosts);
  const selectedPost = useSelector(state => selectPostById(state, route.id));

  function handleAddPost(fields) {
    const id = createId();
    dispatch(postPublished({ id, fields, date: new Date().toISOString() }));
  }
  function handleDeletePost(id) {
    dispatch(postRemoved(id));
  }

  const routed = ["list", "add", "detail"].includes(route.page);
  let page;
  switch (route.page) {
    case "calculator":
      page = <ProductCalculator />;
      break;
    case "posts":
      page = <PostsSinglePage posts={posts} onAdd={handleAddPost} onDelete={handleDeletePost} />;
      break;
    case "list":
      page = <PostsListPage posts={posts} onDelete={handleDeletePost} />;
      break;
    case "add":
      page = <PostAddPage onAdd={handleAddPost} />;
      break;
    case "detail":
      page = <PostDetailPage post={selectedPost} onDelete={handleDeletePost} />;
      break;
    default:
      page = <section className="card"><h2>Страница не найдена</h2><a href="#/calculator">На главную</a></section>;
  }

  return (
    <main className="page">
      <header className="page-header">
        <p className="lab-info">Лабораторная работа № 9 · React + Redux</p>
        <h1>Redux-приложения</h1>
      </header>
      <nav className="tabs" aria-label="Задания">
        <a href="#/calculator" aria-current={route.page === "calculator" ? "page" : undefined}>1. Калькулятор</a>
        <a href="#/posts" aria-current={route.page === "posts" ? "page" : undefined}>2. Посты</a>
        <a href="#/pages/posts" aria-current={routed ? "page" : undefined}>3. Страницы постов</a>
      </nav>
      {page}
      <footer>Состояние покупок и постов хранится в Redux Store.</footer>
    </main>
  );
}
