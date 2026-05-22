import React, { useEffect, useState } from "react"

export default function DishForm() {

  const [name, setName] = useState("")
  const [portionSize, setPortionSize] = useState(100)

  const [products, setProducts] = useState([])
  const [selectedProducts, setSelectedProducts] = useState([])

  const [calories, setCalories] = useState(0)
  const [protein, setProtein] = useState(0)
  const [fat, setFat] = useState(0)
  const [carbs, setCarbs] = useState(0)

  const [category, setCategory] = useState("")

  const [vegan, setVegan] = useState(false)
  const [glutenFree, setGlutenFree] = useState(false)
  const [sugarFree, setSugarFree] = useState(false)

  const [veganAvailable, setVeganAvailable] = useState(false)
  const [glutenAvailable, setGlutenAvailable] = useState(false)
  const [sugarAvailable, setSugarAvailable] = useState(false)

  const [photo, setPhoto] = useState(null)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(r => r.json())
      .then(setProducts)
      .catch(console.error)
  }, [])

  useEffect(() => {

    let c = 0, p = 0, f = 0, cr = 0

    selectedProducts.forEach(item => {
      const product = products.find(p => p.id === item.productId)
      if (!product) return

      c += product.calories * item.grams / 100
      p += product.protein * item.grams / 100
      f += product.fat * item.grams / 100
      cr += product.carbs * item.grams / 100
    })

    setCalories(c)
    setProtein(p)
    setFat(f)
    setCarbs(cr)

  }, [selectedProducts, products])

  useEffect(() => {

    const used = selectedProducts
      .map(i => products.find(p => p.id === i.productId))
      .filter(Boolean)

    const v = used.every(p => p.vegan)
    const g = used.every(p => p.glutenFree)
    const s = used.every(p => p.sugarFree)

    setVeganAvailable(v)
    setGlutenAvailable(g)
    setSugarAvailable(s)

    if (!v) setVegan(false)
    if (!g) setGlutenFree(false)
    if (!s) setSugarFree(false)

  }, [selectedProducts, products])

  function addProduct(id) {
    setSelectedProducts(prev => [...prev, { productId: id, grams: 100 }])
  }

  function changeGrams(index, value) {
    const copy = [...selectedProducts]
    copy[index].grams = Number(value)
    setSelectedProducts(copy)
  }

  function removeProduct(index) {
    const copy = [...selectedProducts]
    copy.splice(index, 1)
    setSelectedProducts(copy)
  }

  async function submit(e) {
    e.preventDefault()

    const macroMap = {
      "!десерт": "DESSERT",
      "!первое": "FIRST",
      "!второе": "SECOND",
      "!напиток": "DRINK",
      "!салат": "SALAD",
      "!суп": "SOUP",
      "!перекус": "SNACK"
    }

    let detectedMacro = null
    let detectedIndex = Infinity

    for (const macro of Object.keys(macroMap)) {
      const idx = name.toLowerCase().indexOf(macro)
      if (idx !== -1 && idx < detectedIndex) {
        detectedMacro = macro
        detectedIndex = idx
      }
    }

    let finalCategory = category
    if (detectedMacro) {
      finalCategory = macroMap[detectedMacro]
    }

    let cleanName = name
      .replace(/!десерт|!первое|!второе|!напиток|!салат|!суп|!перекус/gi, "")
      .replace(/\s+/g, " ")
      .trim()

    const formData = new FormData()

    formData.append("name", cleanName)
    formData.append("portionSize", portionSize)
    formData.append("calories", calories)
    formData.append("protein", protein)
    formData.append("fat", fat)
    formData.append("carbs", carbs)
    formData.append("category", finalCategory)
    formData.append("vegan", vegan)
    formData.append("glutenFree", glutenFree)
    formData.append("sugarFree", sugarFree)

    formData.append("products", JSON.stringify(selectedProducts))

    if (photo) {
      formData.append("image", photo)
    }

    try {
      const res = await fetch("http://localhost:5000/api/dishes", {
        method: "POST",
        body: formData
      })

      const data = await res.json()

      if (!res.ok) {
        alert(data.error || "Ошибка создания блюда")
        return
      }

      alert("Блюдо создано!")

      setPhoto(null)
      setPreview(null)

    } catch (err) {
      console.error(err)
      alert("Сервер недоступен")
    }
  }

  return (
    <div style={styles.page}>
      <form onSubmit={submit} style={styles.card}>

        <h1 style={styles.title}>🍽️ Создание блюда</h1>

        <h3 style={styles.section}>📸 Фото блюда</h3>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0]
            setPhoto(file)

            if (file) {
              setPreview(URL.createObjectURL(file))
            }
          }}
        />

        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "10px",
              marginTop: "10px"
            }}
          />
        )}

        {/* NAME */}
        <input
          style={styles.input}
          placeholder="Название"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        {/* PORTION + CATEGORY */}
        <div style={styles.row}>
          <input
            style={styles.inputSmall}
            type="number"
            placeholder="Порция (г)"
            value={portionSize}
            onChange={e => setPortionSize(e.target.value)}
          />

          <select
            style={styles.inputSmall}
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option value="">Категория</option>
            <option value="DESSERT">Десерт</option>
            <option value="FIRST">Первое</option>
            <option value="SECOND">Второе</option>
            <option value="DRINK">Напиток</option>
            <option value="SALAD">Салат</option>
            <option value="SOUP">Суп</option>
            <option value="SNACK">Перекус</option>
          </select>
        </div>

        {/* PRODUCTS */}
        <h3 style={styles.section}>🥦 Продукты</h3>

        <div style={styles.productsBox}>
          {products.map(p => (
            <button
              key={p.id}
              type="button"
              style={styles.productBtn}
              onClick={() => addProduct(p.id)}
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* SELECTED */}
        <div style={styles.selectedBox}>

          {selectedProducts.map((item, index) => {
            const product = products.find(p => p.id === item.productId)

            return (
              <div key={index} style={styles.selectedItem}>
                <span>{product?.name}</span>

                <input
                  style={styles.grams}
                  type="number"
                  value={item.grams}
                  onChange={e => changeGrams(index, e.target.value)}
                />

                <span>г</span>

                <button
                  type="button"
                  style={styles.removeBtn}
                  onClick={() => removeProduct(index)}
                >
                  ✖
                </button>
              </div>
            )
          })}

        </div>

        {/* KBJU */}
        <h3 style={styles.section}>⚡ КБЖУ</h3>

        <div style={styles.grid}>
          <input style={styles.inputSmall} value={calories} readOnly />
          <input style={styles.inputSmall} value={protein} readOnly />
          <input style={styles.inputSmall} value={fat} readOnly />
          <input style={styles.inputSmall} value={carbs} readOnly />
        </div>

        {/* FLAGS */}
        <h3 style={styles.section}>🌿 Флаги</h3>

        <div style={styles.flags}>

          <label style={styles.check}>
            <input
              type="checkbox"
              checked={vegan}
              disabled={!veganAvailable}
              onChange={e => setVegan(e.target.checked)}
            />
            🌱 Веган
          </label>

          <label style={styles.check}>
            <input
              type="checkbox"
              checked={glutenFree}
              disabled={!glutenAvailable}
              onChange={e => setGlutenFree(e.target.checked)}
            />
            🚫 Глютен
          </label>

          <label style={styles.check}>
            <input
              type="checkbox"
              checked={sugarFree}
              disabled={!sugarAvailable}
              onChange={e => setSugarFree(e.target.checked)}
            />
            🍬 Без сахара
          </label>

        </div>

        <button type="submit" style={styles.button}>
          ➕ Создать блюдо
        </button>

      </form>
    </div>
  )
}

/* ======================= */
/* STYLE */
/* ======================= */

const styles = {

  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fb"
  },

  card: {
    width: "500px",
    padding: "25px",
    borderRadius: "16px",
    background: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  title: {
    textAlign: "center"
  },

  input: {
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none"
  },

  inputSmall: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #ddd"
  },

  row: {
    display: "flex",
    gap: "10px"
  },

  section: {
    marginTop: "10px",
    marginBottom: "5px"
  },

  productsBox: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px"
  },

  productBtn: {
    padding: "6px 10px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    background: "#f9f9f9",
    cursor: "pointer"
  },

  selectedBox: {
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },

  selectedItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },

  grams: {
    width: "70px",
    padding: "6px"
  },

  removeBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "4px 8px",
    cursor: "pointer"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "10px"
  },

  flags: {
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },

  check: {
    display: "flex",
    gap: "6px",
    alignItems: "center"
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "#4CAF50",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  }
}