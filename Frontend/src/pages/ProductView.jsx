import React, { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"

export default function ProductView() {

  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {

    fetch(`http://localhost:5000/api/products/${id}`)
      .then(r => r.json())
      .then(setProduct)
      .catch(console.error)

  }, [id])

  if (!product) {
    return <div style={styles.loading}>Загрузка...</div>
  }

  return (

    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <Link to="/products" style={styles.back}>← Назад</Link>

        <Link to={`/products/${product.id}/edit`} style={styles.edit}>
          ✏️ Редактировать
        </Link>
      </div>

      {/* НАЗВАНИЕ */}
      <h1 style={styles.title}>{product.name}</h1>

      {/* ФОТО */}
      <div style={styles.photoBox}>

        {product.photos ? (
          <img
            src={`http://localhost:5000/uploads/${product.photos}`}
            alt={product.name}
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
        <p>{product.calories} ккал</p>
      </div>

      {/* БЖУ */}
      <div style={styles.card}>
        <h2>🥗 БЖУ</h2>

        <div style={styles.macros}>
          <span>🥩 Белки: {product.protein} г</span>
          <span>🧈 Жиры: {product.fat} г</span>
          <span>🍞 Углеводы: {product.carbs} г</span>
        </div>
      </div>

      {/* КАТЕГОРИЯ */}
      <div style={styles.card}>
        <h2>🏷 Категория</h2>
        <p>{translateCategory(product.category)}</p>
      </div>

      {/* ГОТОВНОСТЬ */}
      <div style={styles.card}>
        <h2>🍳 Степень готовности</h2>
        <p>{translateCooking(product.cookingType)}</p>
      </div>

      <div style={styles.card}>
        <h2>🧾 Состав</h2>
        <p>
          {product.composition || "Состав не указан"}
        </p>
      </div>

      {/* ОСОБЕННОСТИ */}
      <div style={styles.card}>
        <h2>🌿 Особенности</h2>

        <div style={styles.tags}>

          {product.vegan && <span style={styles.tag}>🌱 Веган</span>}
          {product.glutenFree && <span style={styles.tag}>🚫 Глютен</span>}
          {product.sugarFree && <span style={styles.tag}>🍬 Без сахара</span>}

          {!product.vegan &&
            !product.glutenFree &&
            !product.sugarFree && (
              <span style={styles.empty}>Нет особенностей</span>
          )}

        </div>

      </div>

      {/* ДАТА */}
      <div style={styles.card}>
        <h2>🕒 Дата Создания</h2>
        <p>{formatDate(product.createdAt)}</p>
      </div>

      <div style={styles.card}>
        <h2>🕒 Дата редактирования</h2>
        <p>
          {product.updatedAt
            ? formatDate(product.updatedAt)
            : "Не редактировалось"}
        </p>
      </div>

    </div>
  )
}

/* ======================= */
/* HELPERS */
/* ======================= */

function translateCategory(category) {

  const map = {
    MEAT: "Мясной",
    VEGETABLES: "Овощи",
    GRAINS: "Крупы",
    SPICES: "Специи",
    LIQUID: "Жидкости"
  }

  return map[category] || category
}

function translateCooking(type) {

  const map = {
    READY: "Готовый",
    SEMI: "Полуфабрикат",
    NEEDS_COOKING: "Требует приготовления"
  }

  return map[type] || type
}

function formatDate(date) {
  if (!date) return "—"
  return new Date(date).toLocaleString()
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
    objectFit: "cover",
    display: "block"
  },

  noPhoto: {
    padding: "40px",
    background: "#ddd",
    textAlign: "center",
    borderRadius: "12px"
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
    justifyContent: "space-between",
    marginTop: "10px"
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