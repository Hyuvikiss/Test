import { Link } from "react-router-dom"
import React from "react"

export default function DishCard({ dish, onDelete }) {

  async function handleDelete() {
    const confirmDelete = window.confirm("Удалить блюдо?")
    if (!confirmDelete) return

    try {
      const res = await fetch(`http://localhost:5000/api/dishes/${dish.id}`, {
        method: "DELETE"
      })

      const data = await res.json()

      if (!res.ok) {
        alert(data.error || "Ошибка удаления")
        return
      }

      if (onDelete) onDelete(dish.id)

    } catch (err) {
      console.error(err)
      alert("Сервер недоступен")
    }
  }

  function translateCategory(cat) {
    const map = {
      DESSERT: "Десерт",
      FIRST: "Первое",
      SECOND: "Второе",
      DRINK: "Напиток",
      SALAD: "Салат",
      SOUP: "Суп",
      SNACK: "Перекус"
    }

    return map[cat] || cat
  }

  return (
    <div style={styles.card}>

      {dish.photos && (
        <img
          src={`http://localhost:5000/uploads/${dish.photos}`}
          alt={dish.name}
          style={styles.image}
        />
      )}

      {/* НАЗВАНИЕ */}
      <h3 style={styles.title}>{dish.name}</h3>

      {/* КАТЕГОРИЯ */}
      <p style={styles.category}>
        Категория: {translateCategory(dish.category)}
      </p>

      {/* КБЖУ */}
      <div style={styles.kbju}>
        <span>🔥 {dish.calories.toFixed(1)} ккал</span>
        <span>🥩 {dish.protein.toFixed(1)} Б</span>
        <span>🧈 {dish.fat.toFixed(1)} Ж</span>
        <span>🍞 {dish.carbs.toFixed(1)} У</span>
      </div>

      {/* ПОРЦИЯ */}
      <p style={styles.portion}>
        Порция: {dish.portionSize} г
      </p>

      {/* ФЛАГИ */}
      <div style={styles.flags}>
        {dish.vegan && <span style={styles.flag}>🌱 Веган</span>}
        {dish.glutenFree && <span style={styles.flag}>🚫 Глютен</span>}
        {dish.sugarFree && <span style={styles.flag}>🚫 Сахар</span>}
      </div>

      {/* СОСТАВ */}
      <div style={styles.composition}>
        <strong>Состав:</strong>
        <ul>
          {dish.products?.slice(0, 3).map((p) => (
            <li key={p.product.id}>
              {p.product.name} — {p.grams} г
            </li>
          ))}
        </ul>

        {dish.products?.length > 3 && (
          <p>...ещё {dish.products.length - 3}</p>
        )}
      </div>

      {/* КНОПКИ */}
      <div style={styles.actions}>
        <Link to={`/dishes/${dish.id}`}>
          <button style={styles.button}>Открыть</button>
        </Link>

        <Link to={`/dishes/edit/${dish.id}`}>
          <button style={styles.button}>Редактировать</button>
        </Link>

        <button
          onClick={handleDelete}
          style={{ ...styles.button, background: "#ef4444", color: "white" }}
        >
          Удалить
        </button>
      </div>

    </div>
  )
}

/* ======================= */
/* STYLES */
/* ======================= */

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "16px",
    margin: "10px",
    maxWidth: "320px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },

  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px"
  },

  title: {
    margin: "10px 0"
  },

  category: {
    color: "#666"
  },

  kbju: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    margin: "10px 0"
  },

  portion: {
    fontWeight: "bold"
  },

  flags: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    margin: "10px 0"
  },

  flag: {
    background: "#eee",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px"
  },

  composition: {
    marginTop: "10px",
    fontSize: "14px"
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "15px",
    flexWrap: "wrap"
  },

  button: {
    padding: "6px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
}