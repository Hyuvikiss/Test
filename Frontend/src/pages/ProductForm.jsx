import React, { useState } from "react"

export default function ProductForm() {
  const [name, setName] = useState("")
  const [calories, setCalories] = useState("")
  const [protein, setProtein] = useState("")
  const [fat, setFat] = useState("")
  const [carbs, setCarbs] = useState("")

  const [category, setCategory] = useState("")
  const [cookingType, setCookingType] = useState("")
  const [composition, setComposition] = useState("")

  const [vegan, setVegan] = useState(false)
  const [gluten, setGluten] = useState(false)
  const [sugar, setSugar] = useState(false)

  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)

  function handleImage(e) {
    const file = e.target.files[0]
    setImage(file)

    if (file) {
      setPreview(URL.createObjectURL(file))
    }
  }

  async function submit(e) {
    e.preventDefault()

    const p = Number(protein)
    const f = Number(fat)
    const c = Number(carbs)
    const cal = Number(calories)

    if (p + f + c > 100) {
      alert("Сумма БЖУ не может превышать 100")
      return
    }

    const formData = new FormData()

    formData.append("name", name.trim())
    formData.append("calories", cal || 0)
    formData.append("protein", p || 0)
    formData.append("fat", f || 0)
    formData.append("carbs", c || 0)

    formData.append("category", category || "MEAT")
    formData.append("cookingType", cookingType || "READY")
    formData.append("composition", composition)

    formData.append("vegan", vegan)
    formData.append("glutenFree", gluten)
    formData.append("sugarFree", sugar)

    if (image) {
      formData.append("image", image)
    }

    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        body: formData
      })

      if (!res.ok) {
        const err = await res.json()
        alert(err.error || "Ошибка создания продукта")
        return
      }

      alert("Продукт создан!")

      setName("")
      setCalories("")
      setProtein("")
      setFat("")
      setCarbs("")
      setCategory("")
      setCookingType("")
      setComposition("")
      setVegan(false)
      setGluten(false)
      setSugar(false)
      setImage(null)
      setPreview(null)

    } catch (err) {
      console.error(err)
      alert("Ошибка соединения с сервером")
    }
  }

  const isMeatCategory = category === "MEAT"

  return (
    <div style={styles.page}>
      <form onSubmit={submit} style={styles.card}>

        <h1 style={styles.title}>🥦 Создать продукт</h1>

        <input
          style={styles.input}
          placeholder="Название"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <div style={styles.row}>
          <input style={styles.inputSmall} type="number" placeholder="Калории" value={calories} onChange={e => setCalories(e.target.value)} />
          <input style={styles.inputSmall} type="number" placeholder="Белки" value={protein} onChange={e => setProtein(e.target.value)} />
        </div>

        <div style={styles.row}>
          <input style={styles.inputSmall} type="number" placeholder="Жиры" value={fat} onChange={e => setFat(e.target.value)} />
          <input style={styles.inputSmall} type="number" placeholder="Углеводы" value={carbs} onChange={e => setCarbs(e.target.value)} />
        </div>

        <select
            style={styles.input}
            value={category}
            onChange={e => {
              const value = e.target.value

              setCategory(value)

              if (value === "MEAT") {
                setVegan(false)
              }
            }}
          >
          <option value="">Категория</option>
          <option value="MEAT">Мясной</option>
          <option value="VEGETABLES">Овощи</option>
          <option value="GRAINS">Крупы</option>
          <option value="SPICES">Специи</option>
          <option value="LIQUID">Жидкость</option>
          <option value="SWEETS">Сладости</option>
        </select>

        <select style={styles.input} value={cookingType} onChange={e => setCookingType(e.target.value)}>
          <option value="">Готовность</option>
          <option value="READY">Готовый</option>
          <option value="SEMI">Полуфабрикат</option>
          <option value="NEEDS_COOKING">Требует готовки</option>
        </select>

        <textarea
          style={styles.textarea}
          placeholder="Состав продукта"
          value={composition}
          onChange={e => setComposition(e.target.value)}
        />

        <div style={styles.checkBoxBlock}>
          <label
            style={{
              ...styles.checkbox,
              opacity: isMeatCategory ? 0.5 : 1,
              cursor: isMeatCategory ? "not-allowed" : "pointer"
            }}
          >
            <input
              type="checkbox"
              checked={vegan}
              disabled={isMeatCategory}
              onChange={e => setVegan(e.target.checked)}
            />

            🌱 Веган
          </label>

          <label style={styles.checkbox}>
            <input type="checkbox" checked={gluten} onChange={e => setGluten(e.target.checked)} />
            🚫 Глютен
          </label>

          <label style={styles.checkbox}>
            <input type="checkbox" checked={sugar} onChange={e => setSugar(e.target.checked)} />
            🍬 Без сахара
          </label>
        </div>

        {/* IMAGE UPLOAD */}
        <input type="file" accept="image/*" onChange={handleImage} />

        {preview && (
          <div style={{ marginTop: 10 }}>
            <img
              src={preview}
              alt="preview"
              style={{
                width: "100%",
                height: 180,
                objectFit: "cover",
                borderRadius: 10
              }}
            />
          </div>
        )}

        <button type="submit" style={styles.button}>
          ➕ Создать продукт
        </button>

      </form>
    </div>
  )
}

const styles = {

  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fb"
  },

  card: {
    width: "420px",
    padding: "25px",
    borderRadius: "16px",
    background: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  title: {
    textAlign: "center",
    marginBottom: "10px"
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

  checkBoxBlock: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px"
  },

  checkbox: {
    fontSize: "14px",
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
  },

  textarea: {
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none",
    minHeight: "90px",
    resize: "vertical",
    fontFamily: "Arial"
  },
}