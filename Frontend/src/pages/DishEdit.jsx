import React, { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

export default function DishEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [manualKbju, setManualKbju] = useState(false)

  const [form, setForm] = useState({
    name: "",
    category: "",
    portionSize: "",
    vegan: false,
    glutenFree: false,
    sugarFree: false
  })

  const [dates, setDates] = useState({
    createdAt: "",
    updatedAt: ""
  })

  const [products, setProducts] = useState([])
  const [allProducts, setAllProducts] = useState([])

  const [kbju, setKbju] = useState({
    calories: 0,
    protein: 0,
    fat: 0,
    carbs: 0
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)

  /* ========================= */
  /* LOAD */
  /* ========================= */

  useEffect(() => {
    fetch(`http://localhost:5000/api/dishes/${id}`)
      .then(r => r.json())
      .then(data => {

        setForm({
          name: data.name || "",
          category: data.category || "",
          portionSize: data.portionSize || "",
          vegan: !!data.vegan,
          glutenFree: !!data.glutenFree,
          sugarFree: !!data.sugarFree
        })

        setDates({
          createdAt: data.createdAt,
          updatedAt: data.updatedAt
        })

        if (data.photos) {
          setPreview(`http://localhost:5000/uploads/${data.photos}`)
        }

        // продукты
        const loadedProducts = (data.products || []).map(p => ({
          productId: p.product?.id || p.productId,  // 👈 ВОТ ЭТО ГЛАВНОЕ ИСПРАВЛЕНИЕ
          name: p.product?.name || "",
          grams: Number(p.grams || 0),
          calories: p.product?.calories || 0,
          protein: p.product?.protein || 0,
          fat: p.product?.fat || 0,
          carbs: p.product?.carbs || 0
        }))

        setProducts(loadedProducts)

        setLoading(false)
      })
      fetch("http://localhost:5000/api/products")
        .then(r => r.json())
        .then(setAllProducts)
        .catch(console.error)
      .catch(() => setLoading(false))
  }, [id])

  /* ========================= */
  /* AUTO KBJU */
  /* ========================= */

  useEffect(() => {
    if (manualKbju) return

    let c = 0, p = 0, f = 0, ca = 0

    for (const pr of products) {
      const g = Number(pr.grams || 0) / 100

      c += (pr.calories || 0) * g
      p += (pr.protein || 0) * g
      f += (pr.fat || 0) * g
      ca += (pr.carbs || 0) * g
    }

    setKbju({
      calories: c,
      protein: p,
      fat: f,
      carbs: ca
    })

  }, [products, manualKbju])

  /* ========================= */
  /* FORM HANDLERS */
  /* ========================= */

  function updateField(e) {
    const { name, value, type, checked } = e.target

    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }))
  }

  function updateProduct(index, field, value) {
    const copy = [...products]

    copy[index] = {
      ...copy[index],
      [field]: value
    }

    // ❗ если пользователь меняет name — НЕ трогаем productId
    setProducts(copy)
  }

  function addProduct() {
    setProducts(prev => ([
      ...prev,
      {
        productId: "",
        name: "",
        grams: 0,
        calories: 0,
        protein: 0,
        fat: 0,
        carbs: 0
      }
    ]))
  }

  function removeProduct(index) {
    setProducts(prev => prev.filter((_, i) => i !== index))
  }

  function handleImage(e) {
    const file = e.target.files[0]
    if (!file) return

    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  /* ========================= */
  /* SAVE */
  /* ========================= */

  function validateKbju() {
    const sum =
      Number(kbju.protein) +
      Number(kbju.fat) +
      Number(kbju.carbs)

    return sum <= 100
  }

  const cleanProducts = products
    .filter(p => p.productId) // 🔥 КРИТИЧЕСКИ ВАЖНО
    .map(p => ({
      productId: p.productId,
      grams: Number(p.grams || 0)
    }))

  async function save(e) {
    if (!validateKbju()) {
      alert("Сумма БЖУ на 100 г не может превышать 100")
      return
    }
    e.preventDefault()
    setSaving(true)

    const formData = new FormData()

    formData.append("name", form.name)
    formData.append("category", form.category)
    formData.append("portionSize", Number(form.portionSize || 0))

    formData.append("vegan", form.vegan)
    formData.append("glutenFree", form.glutenFree)
    formData.append("sugarFree", form.sugarFree)

    formData.append("calories", kbju.calories)
    formData.append("protein", kbju.protein)
    formData.append("fat", kbju.fat)
    formData.append("carbs", kbju.carbs)

    formData.append("products", JSON.stringify(cleanProducts))
    formData.append("manualKbju", manualKbju)

    if (image) {
      formData.append("image", image)
    }

    try {
      const res = await fetch(`http://localhost:5000/api/dishes/${id}`, {
        method: "PUT",
        body: formData
      })

      const data = await res.json()

      if (!res.ok) {
        alert(data.error || "Ошибка обновления")
        setSaving(false)
        return
      }

      navigate(`/dishes/${id}`)

    } catch (err) {
      console.error(err)
      alert("Ошибка сервера")
    }

    setSaving(false)
  }

  if (loading) return <div style={styles.page}>Загрузка...</div>

  /* ========================= */
  /* UI */
  /* ========================= */

  return (
    <div style={styles.page}>
      <form onSubmit={save} style={styles.card}>

        <h1>✏ Редактирование блюда</h1>

        {/* INFO */}
        <div style={styles.grid}>
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            placeholder="Название"
            style={styles.input}
          />

          <select
            name="category"
            value={form.category}
            onChange={updateField}
            style={styles.input}
          >
            <option value="">Категория</option>
            <option value="FIRST">Первое</option>
            <option value="SECOND">Второе</option>
            <option value="SOUP">Суп</option>
            <option value="SALAD">Салат</option>
          </select>

          <input
            name="portionSize"
            value={form.portionSize}
            onChange={updateField}
            placeholder="Порция"
            style={styles.input}
          />
        </div>

        <label>
          <input
            type="checkbox"
            checked={manualKbju}
            onChange={e => setManualKbju(e.target.checked)}
          />
          ✍️ Ручной KBJU
        </label>

        {/* KBJU */}
        <div style={styles.kbjuBox}>

          <input
            disabled={!manualKbju}
            value={kbju.calories}
            onChange={e => setKbju({ ...kbju, calories: Number(e.target.value) })}
          />

          <input
            disabled={!manualKbju}
            value={kbju.protein}
            onChange={e => setKbju({ ...kbju, protein: Number(e.target.value) })}
          />

          <input
            disabled={!manualKbju}
            value={kbju.fat}
            onChange={e => setKbju({ ...kbju, fat: Number(e.target.value) })}
          />

          <input
            disabled={!manualKbju}
            value={kbju.carbs}
            onChange={e => setKbju({ ...kbju, carbs: Number(e.target.value) })}
          />

        </div>

        {/* PRODUCTS */}
        <h3>Продукты</h3>

        {products.map((p, i) => (
          <div key={i} style={styles.productRow}>

            <select
              value={p.productId}
              onChange={e => updateProduct(i, "productId", e.target.value)}
              style={styles.smallInput}
            >
              <option value="">Выберите продукт</option>

              {allProducts.map(item => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>

            <input
              placeholder="Граммы"
              type="number"
              value={Number(p.grams)}
              onChange={e => updateProduct(i, "grams", e.target.value)}
              style={styles.smallInput}
            />

            <button
              type="button"
              onClick={() => removeProduct(i)}
              style={styles.deleteBtn}
            >
              ✕
            </button>

          </div>
        ))}

        <button type="button" onClick={addProduct} style={styles.addBtn}>
          + Добавить продукт
        </button>

        {/* PHOTO */}
        <input type="file" onChange={handleImage} />

        {preview && (
          <img src={preview} style={styles.photo} />
        )}

        {/* SAVE */}
        <button type="submit" disabled={saving} style={styles.saveBtn}>
          {saving ? "Сохранение..." : "Сохранить"}
        </button>

        <div style={{ marginTop: "15px" }}>
          <p>
            ♻️ Обновлено: <b>{formatDate(dates.updatedAt)}</b>
          </p>
        </div>

      </form>
    </div>
  )
}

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
/* ========================= */
/* STYLES */
/* ========================= */

const styles = {
  page: { padding: "30px", background: "#f4f7fb", minHeight: "100vh" },

  card: {
    maxWidth: "900px",
    margin: "0 auto",
    background: "white",
    padding: "20px",
    borderRadius: "12px"
  },

  grid: {
    display: "grid",
    gap: "10px"
  },

  input: {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px"
  },

  kbjuBox: {
    display: "flex",
    gap: "15px",
    margin: "15px 0"
  },

  productRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "8px"
  },

  smallInput: {
    flex: 1,
    padding: "8px",
    border: "1px solid #ddd",
    borderRadius: "6px"
  },

  deleteBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "8px"
  },

  addBtn: {
    marginTop: "10px",
    padding: "10px",
    border: "none",
    background: "#4f46e5",
    color: "white",
    borderRadius: "8px"
  },

  photo: {
    width: "100%",
    marginTop: "15px",
    borderRadius: "10px"
  },

  saveBtn: {
    marginTop: "20px",
    padding: "12px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "10px"
  }
}