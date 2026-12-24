import React from "react";
import ProductCalculator from "./components/ProductCalculator.jsx";
import { PostsSinglePage, PostsListPage, PostAddPage, PostDetailPage } from "./components/Posts.jsx";
import { addPost, createId, removePost } from "./model.js";
import { useHashRoute, useStoredList } from "./hooks.js";

export default function AppComponent() {
  const route = useHashRoute();
  const [products, setProducts] = useStoredList("lab8-products-v1");
  const [posts, setPosts] = useStoredList("lab8-posts-v1");

  function handleAddPost(fields) {
    const id = createId();
    setPosts(current => addPost(current, id, fields).posts);
  }
  function handleDeletePost(id) {
    setPosts(current => removePost(current, id));
  }

  const routed = ["list", "add", "detail"].includes(route.page);
  let page;
  switch (route.page) {
    case "calculator":
      page = <ProductCalculator products={products} setProducts={setProducts} />;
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
      page = <PostDetailPage post={posts.find(post => post.id === route.id)} onDelete={handleDeletePost} />;
      break;
    default:
      page = <section className="card"><h2>Страница не найдена</h2><a href="#/calculator">На главную</a></section>;
  }

  return (
    <main className="page">
      <header className="page-header">
        <p className="lab-info">Лабораторная работа № 8 · React</p>
        <h1>React-приложения</h1>
      </header>
      <nav className="tabs" aria-label="Задания">
        <a href="#/calculator" aria-current={route.page === "calculator" ? "page" : undefined}>1. Калькулятор</a>
        <a href="#/posts" aria-current={route.page === "posts" ? "page" : undefined}>2. Посты</a>
        <a href="#/pages/posts" aria-current={routed ? "page" : undefined}>3. Страницы постов</a>
      </nav>
      {page}
      <footer>Покупки и посты сохраняются в браузере, если локальное хранилище доступно.</footer>
    </main>
  );
}
