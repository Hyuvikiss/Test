import React, { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

export default function ProductEdit() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: "",
    calories: "",
    protein: "",
    fat: "",
    carbs: "",
    composition: "",
    category: "",
    cookingType: "",
    vegan: false,
    glutenFree: false,
    sugarFree: false
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(r => r.json())
      .then(data => {
        setForm({
          name: data.name || "",
          calories: data.calories || "",
          protein: data.protein || "",
          fat: data.fat || "",
          carbs: data.carbs || "",
          composition: data.composition || "",
          category: data.category || "MEAT",
          cookingType: data.cookingType || "READY",
          updatedAt: data.updatedAt || "",
          vegan: !!data.vegan,
          glutenFree: !!data.glutenFree,
          sugarFree: !!data.sugarFree
        })

        if (data.photos) {
          setPreview(`http://localhost:5000/uploads/${data.photos}`)
        }

        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [id])

  function updateField(e) {
    const { name, value, type, checked } = e.target

    setForm(prev => {

      const updatedValue =
        type === "checkbox"
          ? checked
          : value

      const updatedForm = {
        ...prev,
        [name]: updatedValue
      }

      // если выбрали мясную категорию —
      // автоматически убираем vegan
      if (name === "category" && value === "MEAT") {
        updatedForm.vegan = false
      }

      return updatedForm
    })
  }

  function handleImage(e) {
    const file = e.target.files[0]

    if (!file) return

    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  async function save(e) {
    e.preventDefault()

    setSaving(true)

    const formData = new FormData()

    formData.append("name", form.name)
    formData.append("category", form.category)
    formData.append("cookingType", form.cookingType)

    formData.append("composition", form.composition)

    formData.append("vegan", form.vegan)
    formData.append("glutenFree", form.glutenFree)
    formData.append("sugarFree", form.sugarFree)

    formData.append("calories", Number(form.calories || 0))
    formData.append("protein", Number(form.protein || 0))
    formData.append("fat", Number(form.fat || 0))
    formData.append("carbs", Number(form.carbs || 0))

    if (image) {
      formData.append("image", image)
    }

    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "PUT",
        body: formData
      })

      const data = await res.json()

      if (!res.ok) {
        alert(data.error || "Ошибка обновления")
        setSaving(false)
        return
      }

      navigate(`/products/${id}`)

    } catch (err) {
      console.error(err)
      alert("Ошибка соединения с сервером")
    }

    setSaving(false)
  }

  if (loading) {
    return (
      <div style={styles.loaderPage}>
        <div style={styles.loaderCard}>
          <div style={styles.spinner}></div>
          <div>Загрузка продукта...</div>
        </div>
      </div>
    )
  }

  const isMeatCategory = form.category === "MEAT"

  return (
    <div style={styles.page}>
      <form onSubmit={save} style={styles.card}>

        <div style={styles.header}>
          <div>
            <div style={styles.badge}>
              Редактирование
            </div>

            <h1 style={styles.title}>
              ✏ Изменение продукта
            </h1>

            <div style={styles.subtitle}>
              Обновите информацию о продукте
            </div>
          </div>
        </div>

        <div style={styles.sectionTitle}>
          Основная информация
        </div>

        <div style={styles.sectionTitle}>
          Состав продукта
        </div>

        <Field label="Описание / состав">
          <textarea
            style={styles.textarea}
            name="composition"
            value={form.composition}
            onChange={updateField}
          />
        </Field>

        <div style={styles.grid}>
          <Field label="Название продукта">
            <input
              style={styles.input}
              name="name"
              value={form.name}
              onChange={updateField}
              placeholder="Например: Куриное филе"
            />
          </Field>

          <Field label="Категория">
            <select
              style={styles.input}
              name="category"
              value={form.category}
              onChange={updateField}
            >
              <option value="MEAT">Мясной</option>
              <option value="VEGETABLES">Овощи</option>
              <option value="GRAINS">Крупы</option>
              <option value="SPICES">Специи</option>
              <option value="LIQUID">Жидкость</option>
              <option value="SWEETS">Сладости</option>
            </select>
          </Field>

          <Field label="Тип приготовления">
            <select
              style={styles.input}
              name="cookingType"
              value={form.cookingType}
              onChange={updateField}
            >
              <option value="READY">Готовый</option>
              <option value="SEMI">Полуфабрикат</option>
              <option value="NEEDS_COOKING">Требует готовки</option>
            </select>
          </Field>

          <Field label="Калории">
            <input
              style={styles.input}
              type="number"
              name="calories"
              value={form.calories}
              onChange={updateField}
              placeholder="0"
            />
          </Field>
        </div>

        <div style={styles.sectionTitle}>
          БЖУ
        </div>

        <div style={styles.nutritionGrid}>
          <Field label="Белки">
            <input
              style={styles.input}
              type="number"
              name="protein"
              value={form.protein}
              onChange={updateField}
              placeholder="0"
            />
          </Field>

          <Field label="Жиры">
            <input
              style={styles.input}
              type="number"
              name="fat"
              value={form.fat}
              onChange={updateField}
              placeholder="0"
            />
          </Field>

          <Field label="Углеводы">
            <input
              style={styles.input}
              type="number"
              name="carbs"
              value={form.carbs}
              onChange={updateField}
              placeholder="0"
            />
          </Field>
        </div>

        <div style={styles.sectionTitle}>
          Ограничения
        </div>

        <div style={styles.checkboxGrid}>
          <label
            style={{
              ...styles.checkboxCard,
              opacity: isMeatCategory ? 0.5 : 1,
              cursor: isMeatCategory ? "not-allowed" : "pointer"
            }}
          >
            <input
              type="checkbox"
              name="vegan"
              checked={form.vegan}
              disabled={isMeatCategory}
              onChange={updateField}
            />

            <div>
              <div style={styles.checkboxTitle}>🌱 Vegan</div>

              <div style={styles.checkboxText}>
                Подходит для веганов
              </div>
            </div>
          </label>

          <label style={styles.checkboxCard}>
            <input
              type="checkbox"
              name="glutenFree"
              checked={form.glutenFree}
              onChange={updateField}
            />

            <div>
              <div style={styles.checkboxTitle}>🚫 Gluten</div>
              <div style={styles.checkboxText}>
                Без глютена
              </div>
            </div>
          </label>

          <label style={styles.checkboxCard}>
            <input
              type="checkbox"
              name="sugarFree"
              checked={form.sugarFree}
              onChange={updateField}
            />

            <div>
              <div style={styles.checkboxTitle}>🍬 Sugar Free</div>
              <div style={styles.checkboxText}>
                Без сахара
              </div>
            </div>
          </label>

        </div>

        <div style={styles.sectionTitle}>
          Фото продукта
        </div>

        <div style={styles.photoSection}>

          {preview ? (
            <img
              src={preview}
              alt="preview"
              style={styles.preview}
            />
          ) : (
            <div style={styles.emptyPhoto}>
              Нет фотографии
            </div>
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
          />

        </div>

        <div style={styles.footer}>

          <div style={styles.date}>
            Последнее обновление:
            <br />
            <strong>{form.updatedAt || "—"}</strong>
          </div>

          <div style={styles.buttons}>
            <button
              type="button"
              style={styles.cancelButton}
              onClick={() => navigate(-1)}
            >
              Назад
            </button>

            <button
              type="submit"
              style={styles.saveButton}
              disabled={saving}
            >
              {saving ? "Сохранение..." : "💾 Сохранить"}
            </button>
          </div>

        </div>

      </form>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div style={styles.field}>
      <label style={styles.label}>
        {label}
      </label>

      {children}
    </div>
  )
}

const styles = {

  page: {
    minHeight: "100vh",
    background: "#f4f7fb",
    padding: "40px 20px",
    display: "flex",
    justifyContent: "center"
  },

  card: {
    width: "100%",
    maxWidth: "950px",
    background: "#fff",
    borderRadius: "24px",
    padding: "35px",
    boxShadow: "0 15px 45px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  header: {
    marginBottom: "10px"
  },

  badge: {
    display: "inline-block",
    background: "#eef2ff",
    color: "#4f46e5",
    padding: "6px 12px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "600",
    marginBottom: "12px"
  },

  title: {
    margin: 0,
    fontSize: "34px",
    fontWeight: "700",
    color: "#111827"
  },

  subtitle: {
    marginTop: "8px",
    color: "#6b7280",
    fontSize: "15px"
  },

  sectionTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#111827",
    marginTop: "10px",
    marginBottom: "-5px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px"
  },

  nutritionGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: "18px"
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },

  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151"
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid #dbe3ee",
    background: "#f9fbff",
    fontSize: "15px",
    transition: "0.2s",
    outline: "none"
  },

  textarea: {
    width: "100%",
    boxSizing: "border-box",
    minHeight: "120px",
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid #dbe3ee",
    background: "#f9fbff",
    fontSize: "15px",
    resize: "vertical",
    outline: "none"
  },

  checkboxGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: "15px"
  },

  checkboxCard: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    padding: "18px",
    borderRadius: "16px",
    border: "1px solid #e5e7eb",
    background: "#fafbff",
    cursor: "pointer"
  },

  checkboxTitle: {
    fontWeight: "700",
    marginBottom: "4px"
  },

  checkboxText: {
    fontSize: "13px",
    color: "#6b7280"
  },

  footer: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap"
  },

  date: {
    fontSize: "13px",
    color: "#6b7280",
    lineHeight: "1.6"
  },

  buttons: {
    display: "flex",
    gap: "12px"
  },

  cancelButton: {
    padding: "13px 18px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    background: "white",
    cursor: "pointer",
    fontWeight: "600"
  },

  saveButton: {
    padding: "13px 22px",
    border: "none",
    borderRadius: "12px",
    background: "#4f46e5",
    color: "white",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "15px"
  },

  loaderPage: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f7fb"
  },

  loaderCard: {
    background: "white",
    padding: "30px 40px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    fontWeight: "600"
  },

  spinner: {
    width: "20px",
    height: "20px",
    border: "3px solid #ddd",
    borderTop: "3px solid #4f46e5",
    borderRadius: "50%",
    animation: "spin 1s linear infinite"
  },

    photoSection: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  preview: {
    width: "100%",
    height: "320px",
    objectFit: "cover",
    borderRadius: "16px",
    border: "1px solid #e5e7eb"
  },

  emptyPhoto: {
    width: "100%",
    height: "320px",
    borderRadius: "16px",
    background: "#f3f4f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#6b7280"
  },
}