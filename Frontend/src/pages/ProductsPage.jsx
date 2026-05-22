import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export default function ProductsPage() {

  const [products, setProducts] = useState([])
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")
  const [vegan, setVegan] = useState(false)
  const [gluten, setGluten] = useState(false)
  const [sugar, setSugar] = useState(false)
  const [file, setFile] = useState(null)
  const [sort, setSort] = useState("")
  const [ready, setReady] = useState("")

  if (file) {
    formData.append("photos", file)
  }

  useEffect(() => {
    loadProducts()
  }, [])

  function loadProducts() {
  fetch("http://localhost:5000/api/products")
    .then(r => r.json())
    .then(data => {
      console.log("PRODUCTS:", data) // 👈 ВОТ СЮДА
      console.log("FIRST PRODUCT:", data[0]) // 👈 ВОТ СЮДА
      setProducts(data)
    })
    .catch(err => console.error("Ошибка загрузки:", err))
}

  async function deleteProduct(id) {
    const ok = confirm("Удалить продукт?")
    if (!ok) return

    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE"
      })

      if (!res.ok) throw new Error("Ошибка удаления")

      setProducts(prev => prev.filter(p => p.id !== id))

    } catch (e) {
      alert("Не удалось удалить продукт")
      console.error(e)
    }
  }

  let filtered = products.filter(p => {
    const nameOk = p.name.toLowerCase().includes(search.toLowerCase())
    const categoryOk = !category || p.category === category
    const veganOk = !vegan || p.vegan
    const glutenOk = !gluten || p.glutenFree
    const sugarOk = !sugar || p.sugarFree
    const readyOk = !ready || p.cookingType === ready

    return nameOk && categoryOk && veganOk && glutenOk && sugarOk && readyOk
  })

  filtered = [...filtered].sort((a, b) => {
    switch (sort) {

      case "name":
        return a.name.localeCompare(b.name)

      case "calories":
        return b.calories - a.calories

      case "protein":
        return b.protein - a.protein

      case "fat":
        return b.fat - a.fat

      case "carbs":
        return b.carbs - a.carbs

      default:
        return 0
    }
  })

  return (
    <div style={styles.page}>

      <div style={styles.header}>

        <h1>🥦 Продукты</h1>

        <div style={styles.headerButtons}>

          <Link to="/" style={styles.homeBtn}>
            🏠 Главная
          </Link>

          <Link to="/products/new" style={styles.createBtn}>
            + Создать продукт
          </Link>

        </div>

      </div>

      <input
        placeholder="🔍 Поиск продукта..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={styles.search}
      />

      <div style={styles.filters}>
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={styles.select}
        >
          <option value="">Все категории</option>
          <option value="MEAT">🥩 Мясо</option>
          <option value="VEGETABLES">🥕 Овощи</option>
          <option value="GRAINS">🌾 Крупы</option>
          <option value="SPICES">🌿 Специи</option>
          <option value="LIQUID">🥤 Жидкости</option>
        </select>

        <label style={styles.check}>
          <input type="checkbox" checked={vegan} onChange={e => setVegan(e.target.checked)} />
          🌱 Веган
        </label>

        <label style={styles.check}>
          <input type="checkbox" checked={gluten} onChange={e => setGluten(e.target.checked)} />
          🚫 Глютен
        </label>

        <label style={styles.check}>
          <input type="checkbox" checked={sugar} onChange={e => setSugar(e.target.checked)} />
          🍬 Без сахара
        </label>

        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          style={styles.select}
        >
          <option value="">Без сортировки</option>
          <option value="name">Название (А-Я)</option>
          <option value="calories">Калорийность</option>
          <option value="protein">Белки</option>
          <option value="fat">Жиры</option>
          <option value="carbs">Углеводы</option>
        </select>

        <select
          value={ready}
          onChange={e => setReady(e.target.value)}
          style={styles.select}
        >
          <option value="">Степень готовности</option>

          <option value="NEEDS_COOKING">Требует приготовления</option>
          <option value="PARTIALLY_READY">Полуфабрикат</option>
          <option value="READY">Готов</option>
        </select>
      </div>

      <div style={styles.grid}>

        {filtered.map(p => {

          const image = p.photos
            ? `http://localhost:5000/uploads/${p.photos}`
            : "https://dummyimage.com/300x180/eeeeee/333333&text=No+Image"

          return (
            <div key={p.id} style={styles.card}>

              {/* 📷 IMAGE */}
              <img
                src={image}
                alt={p.name}
                style={styles.image}
              />

              <div style={styles.cardTop}>
                <h3 style={styles.title}>{p.name}</h3>
                <span style={styles.badge}>{p.category}</span>
              </div>

              <div style={styles.kcal}>
                ⚡ {p.calories} ккал
              </div>

              <div style={styles.macros}>
                <span>🥩 {p.protein}g</span>
                <span>🧈 {p.fat}g</span>
                <span>🍞 {p.carbs}g</span>
              </div>

              <div style={styles.flags}>
                {p.vegan && <span>🌱 Vegan</span>}
                {p.glutenFree && <span>🚫 Gluten</span>}
                {p.sugarFree && <span>🍬 Sugar-free</span>}
              </div>

              <div style={styles.actions}>

                <Link to={`/products/${p.id}`} style={styles.openBtn}>
                  Открыть →
                </Link>

                <Link to={`/products/${p.id}/edit`} style={styles.editBtn}>
                  ✏️
                </Link>

                <button
                  onClick={() => deleteProduct(p.id)}
                  style={styles.deleteBtn}
                >
                  🗑
                </button>

              </div>

            </div>
          )
        })}

      </div>

    </div>
  )
}

const styles = {

  page: {
    padding: "30px",
    fontFamily: "Arial",
    background: "#f6f7fb",
    minHeight: "100vh"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  headerButtons: {
    display: "flex",
    gap: "10px"
  },

  homeBtn: {
    background: "#4f46e5",
    color: "white",
    padding: "10px 15px",
    borderRadius: "8px",
    textDecoration: "none"
  },

  createBtn: {
    background: "#4f46e5",
    color: "white",
    padding: "10px 15px",
    borderRadius: "8px",
    textDecoration: "none"
  },

  search: {
    width: "100%",
    padding: "12px",
    margin: "20px 0",
    borderRadius: "8px",
    border: "1px solid #ddd"
  },

  filters: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "20px"
  },

  select: {
    padding: "8px",
    borderRadius: "6px"
  },

  check: {
    background: "#fff",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "1px solid #eee"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "white",
    borderRadius: "14px",
    padding: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
    transition: "0.2s",
    overflow: "hidden"
  },

  image: {
    width: "100%",
    height: "160px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px"
  },

  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  title: {
    fontSize: "16px"
  },

  badge: {
    fontSize: "12px",
    background: "#eee",
    padding: "3px 6px",
    borderRadius: "6px"
  },

  kcal: {
    marginTop: "10px",
    fontWeight: "bold"
  },

  macros: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
    fontSize: "13px",
    color: "#555"
  },

  flags: {
    marginTop: "10px",
    fontSize: "12px",
    color: "#4f46e5",
    display: "flex",
    gap: "6px",
    flexWrap: "wrap"
  },

  openBtn: {
    padding: "6px",
    background: "#f3f4f6",
    borderRadius: "6px",
    textDecoration: "none",
    color: "#111",
    flex: 1,
    textAlign: "center",
    marginRight: "8px"
  },

  deleteBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    cursor: "pointer"
  },

  editBtn: {
    background: "#facc15",
    color: "#111",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    cursor: "pointer",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  actions: {
    display: "flex",
    gap: "8px",
    marginTop: "12px"
  }
}