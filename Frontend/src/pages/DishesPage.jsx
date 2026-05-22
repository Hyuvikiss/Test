import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import DishCard from "../components/DishCard"

export default function DishesPage() {

  const [dishes, setDishes] = useState([])
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")
  const [vegan, setVegan] = useState(false)
  const [glutenFree, setGlutenFree] = useState(false)
  const [sugarFree, setSugarFree] = useState(false)
  const [sort, setSort] = useState("new")

  useEffect(() => {
    fetch("http://localhost:5000/api/dishes")
      .then(r => r.json())
      .then(setDishes)
      .catch(console.error)
  }, [])

    async function handleDelete(id) {
    try {
      const res = await fetch(`http://localhost:5000/api/dishes/${id}`, {
        method: "DELETE"
      })

      if (!res.ok) {
        alert("Ошибка удаления")
        return
      }

      setDishes(prev => prev.filter(d => d.id !== id))

    } catch (err) {
      console.error(err)
      alert("Ошибка сервера")
    }
  }


    const filtered = dishes
      .filter(d => {
        const searchOk =
          d.name.toLowerCase().includes(search.toLowerCase())

        const categoryOk =
          !category || d.category === category

        const veganOk =
          !vegan || d.vegan

        const glutenOk =
          !glutenFree || d.glutenFree

        const sugarOk =
          !sugarFree || d.sugarFree

        return searchOk && categoryOk && veganOk && glutenOk && sugarOk
      })
      .sort((a, b) => {
        if (sort === "new") {
          return new Date(b.createdAt) - new Date(a.createdAt)
        }

        if (sort === "old") {
          return new Date(a.createdAt) - new Date(b.createdAt)
        }

        if (sort === "name") {
          return a.name.localeCompare(b.name)
        }

        return 0
      })

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>

        <div style={styles.titleBlock}>
          <h1>🍽️ Блюда</h1>
        </div>

        <div style={styles.headerActions}>

          <Link to="/" style={styles.homeBtn}>
            🏠 Главная
          </Link>

          <Link to="/dishes/new" style={styles.createBtn}>
            + Создать блюдо
          </Link>

        </div>

      </div>

      {/* SEARCH */}
      <input
        placeholder="🔍 Поиск блюда..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* FILTERS */}
      <div style={styles.filters}>

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={styles.select}
        >
          <option value="">Все категории</option>
          <option value="DESSERT">Десерт</option>
          <option value="FIRST">Первое</option>
          <option value="SECOND">Второе</option>
          <option value="DRINK">Напиток</option>
          <option value="SALAD">Салат</option>
          <option value="SOUP">Суп</option>
          <option value="SNACK">Перекус</option>
        </select>

        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          style={styles.select}
        >
          <option value="new">Сначала новые</option>
          <option value="old">Сначала старые</option>
          <option value="name">По названию</option>
        </select>

        <label style={styles.check}>
          <input
            type="checkbox"
            checked={vegan}
            onChange={e => setVegan(e.target.checked)}
          />
          🌱 Веган
        </label>

        <label style={styles.check}>
          <input
            type="checkbox"
            checked={glutenFree}
            onChange={e => setGlutenFree(e.target.checked)}
          />
          🚫 Глютен
        </label>

        <label style={styles.check}>
          <input
            type="checkbox"
            checked={sugarFree}
            onChange={e => setSugarFree(e.target.checked)}
          />
          🍬 Без сахара
        </label>

      </div>

      {/* GRID */}
      <div style={styles.grid}>
        {filtered.map(dish => (
          <div key={dish.id} style={styles.card}>
            <DishCard dish={dish} onDelete={handleDelete} />
          </div>
        ))}
      </div>

    </div>
  )
}

/* ====================== */
/* STYLE */
/* ====================== */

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

  headerActions: {
  display: "flex",
  gap: "10px",
  alignItems: "center"
  },

  homeBtn: {
    background: "#4f46e5",
    color: "white",
    padding: "10px 15px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600"
  },

  titleBlock: {
    display: "flex",
    alignItems: "center"
  },

  createBtn: {
    background: "#4f46e5",
    color: "white",
    padding: "10px 15px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600"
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
    borderRadius: "6px",
    border: "1px solid #ddd"
  },

  check: {
    background: "#fff",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "1px solid #eee",
    display: "flex",
    gap: "6px",
    alignItems: "center"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "white",
    borderRadius: "14px",
    padding: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
  }
}