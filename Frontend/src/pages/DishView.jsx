import React, { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"

export default function DishView() {

  const { id } = useParams()
  const [dish, setDish] = useState(null)

  useEffect(() => {

    fetch(`http://localhost:5000/api/dishes/${id}`)
      .then(r => r.json())
      .then(setDish)
      .catch(console.error)

  }, [id])

  function formatDate(date) {
    if (!date) return "—"
    return new Date(date).toLocaleString("ru-RU", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  if (!dish) {
    return <div style={styles.loading}>Загрузка...</div>
  }

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>

        <Link to="/dishes" style={styles.back}>
          ← Назад
        </Link>

        <Link to={`/dishes/edit/${dish.id}`} style={styles.edit}>
          ✏️ Редактировать
        </Link>

      </div>

      {/* НАЗВАНИЕ */}
      <h1 style={styles.title}>{dish.name}</h1>

      {/* ФОТО */}
      <div style={styles.photoBox}>

        {dish.photos ? (
          <img
            src={`http://localhost:5000/uploads/${dish.photos}`}
            alt={dish.name}
            style={styles.photo}
          />
        ) : (
          <div style={styles.noPhoto}>
            Нет фотографии
          </div>
        )}

      </div>

      {/* КАЛОРИЙНОСТЬ */}
      <div style={styles.card}>
        <h2>🔥 Калорийность</h2>
        <p>{dish.calories} ккал</p>
      </div>

      {/* БЖУ */}
      <div style={styles.card}>
        <h2>🥗 БЖУ</h2>

        <div style={styles.macros}>
          <span>🥩 Белки: {dish.protein} г</span>
          <span>🧈 Жиры: {dish.fat} г</span>
          <span>🍞 Углеводы: {dish.carbs} г</span>
        </div>
      </div>

      {/* КАТЕГОРИЯ */}
      <div style={styles.card}>
        <h2>🏷 Категория</h2>
        <p>{translateCategory(dish.category)}</p>
      </div>

      {/* ПОРЦИЯ */}
      <div style={styles.card}>
        <h2>🍽 Порция</h2>
        <p>{dish.portionSize} г</p>
      </div>

      {/* ФЛАГИ */}
      <div style={styles.card}>
        <h2>🌿 Особенности</h2>

        <div style={styles.tags}>
          {dish.vegan && <span style={styles.tag}>🌱 Веган</span>}
          {dish.glutenFree && <span style={styles.tag}>🚫 Глютен</span>}
          {dish.sugarFree && <span style={styles.tag}>🍬 Без сахара</span>}

          {!dish.vegan && !dish.glutenFree && !dish.sugarFree && (
            <span style={styles.empty}>Нет особенностей</span>
          )}
        </div>
      </div>

      {/* СОСТАВ */}
      <div style={styles.card}>
        <h2>🥦 Состав</h2>

        <ul>
          {dish.products?.map(p => (
            <li key={p.id}>
              {p.product?.name} — {p.grams} г
            </li>
          ))}
        </ul>

      </div>

      <div style={styles.card}>
        <h2>🕒 Дата создания</h2>
        <p>{formatDate(dish.createdAt)}</p>
      </div>

      <div style={styles.card}>
        <h2>♻️ Дата редактирования</h2>
        <p>
          {dish.updatedAt && dish.updatedAt !== dish.createdAt
            ? formatDate(dish.updatedAt)
            : "—"}
        </p>
      </div>

    </div>
  )
}

/* ======================= */
/* HELPERS */
/* ======================= */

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

/* ======================= */
/* STYLES */
/* ======================= */

const styles = {

  page: {
    padding: "30px",
    maxWidth: "800px",
    margin: "0 auto",
    fontFamily: "Arial",
    background: "#f6f7fb",
    minHeight: "100vh"
  },

  loading: {
    padding: "40px",
    textAlign: "center"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px"
  },

  back: {
    textDecoration: "none",
    color: "#333"
  },

  edit: {
    background: "#4f46e5",
    color: "white",
    padding: "8px 12px",
    borderRadius: "8px",
    textDecoration: "none"
  },

  title: {
    marginBottom: "20px"
  },

  photoBox: {
    width: "100%",
    height: "420px",
    overflow: "hidden",
    borderRadius: "16px",
    background: "#e5e7eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "20px"
  },

  photo: {
    width: "100%",
    height: "100%",
    objectFit: "cover"
  },

  noPhoto: {
    padding: "40px",
    color: "#666"
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
  },

  macros: {
    display: "flex",
    justifyContent: "space-between"
  },

  tags: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap"
  },

  tag: {
    background: "#eef2ff",
    color: "#4f46e5",
    padding: "5px 10px",
    borderRadius: "8px",
    fontSize: "12px"
  },

  empty: {
    color: "#999"
  }
}