import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createId, formatMoney, upsertProduct } from "../model.js";
import { productSaved, productRemoved, selectProducts, selectTotal } from "../store/productsSlice.js";

const EMPTY = { name: "", price: "", quantity: "1" };

export default function ProductCalculator() {
  const products = useSelector(selectProducts);
  const total = useSelector(selectTotal);
  const dispatch = useDispatch();
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const nameRef = useRef(null);

  useEffect(() => {
    if (editingId !== null) nameRef.current?.focus();
  }, [editingId]);

  function update(event) {
    const { name, value } = event.target;
    setFields(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: "" }));
  }

  function reset() {
    setFields(EMPTY);
    setEditingId(null);
    setErrors({});
  }

  function handleSubmit(event) {
    event.preventDefault();
    const id = editingId ?? createId();
    const result = upsertProduct(products, id, fields);
    setErrors(result.errors);
    if (Object.keys(result.errors).length) return;
    dispatch(productSaved({ id, fields }));
    reset();
    nameRef.current?.focus();
  }

  function startEdit(product) {
    setEditingId(product.id);
    setFields({ name: product.name, price: (product.price / 100).toFixed(2), quantity: String(product.quantity) });
    setErrors({});
  }

  function handleDelete(id) {
    dispatch(productRemoved(id));
    if (editingId === id) reset();
  }

  return (
    <section className="card">
      <header className="section-header">
        <h2>Калькулятор продуктов</h2>
      </header>
      <form className="product-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="product-name">Название</label>
          <input ref={nameRef} id="product-name" name="name" value={fields.name}
            onChange={update} placeholder="Например, молоко" maxLength={120}
            aria-invalid={Boolean(errors.name)} />
          {errors.name && <span className="error" role="alert">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="product-price">Цена за единицу, руб.</label>
          <input id="product-price" name="price" inputMode="decimal" value={fields.price}
            onChange={update} placeholder="0,00" aria-invalid={Boolean(errors.price)} />
          {errors.price && <span className="error" role="alert">{errors.price}</span>}
        </div>
        <div className="field">
          <label htmlFor="product-quantity">Количество, шт.</label>
          <input id="product-quantity" name="quantity" inputMode="numeric" value={fields.quantity}
            onChange={update} aria-invalid={Boolean(errors.quantity)} />
          {errors.quantity && <span className="error" role="alert">{errors.quantity}</span>}
        </div>
        <div className="form-actions">
          <button type="submit" className="primary">{editingId === null ? "Добавить" : "Сохранить"}</button>
          {editingId !== null && <button className="secondary" type="button" onClick={reset}>Отмена</button>}
        </div>
      </form>

      <p className="hint">Для изменения покупки нажмите «Изменить» или дважды щёлкните по строке таблицы.</p>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Название</th><th>Цена</th><th>Кол-во</th><th>Сумма</th><th>Действия</th></tr></thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} className={editingId === product.id ? "editing-row" : ""}
                onDoubleClick={event => {
                  if (!event.target.closest("button")) startEdit(product);
                }}>
                <td>{product.name}</td>
                <td>{formatMoney(product.price)}</td>
                <td>{product.quantity}</td>
                <td className="line-total">{formatMoney(product.price * product.quantity)}</td>
                <td>
                  <div className="row-actions">
                    <button className="secondary small" type="button" onClick={() => startEdit(product)}
                      aria-label={"Изменить " + product.name}>Изменить</button>
                    <button className="danger small" type="button" onClick={() => handleDelete(product.id)}
                      aria-label={"Удалить " + product.name}>Удалить</button>
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && <tr><td className="empty" colSpan="5">Нет покупок. Добавьте первый продукт.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="total" aria-live="polite">
        <span>Итого</span><strong>{formatMoney(total)}</strong>
      </div>
    </section>
  );
}
