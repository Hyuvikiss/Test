const BASE_URL = "http://localhost:5000/api/products"


/* ===================== */
/* GET ALL */
/* ===================== */

export async function getProducts() {

  const res = await fetch(BASE_URL)

  if(!res.ok) {
    throw new Error("Ошибка загрузки продуктов")
  }

  return res.json()
}


/* ===================== */
/* GET BY ID */
/* ===================== */

export async function getProductById(id) {

  const res = await fetch(`${BASE_URL}/${id}`)

  if(!res.ok) {
    throw new Error("Продукт не найден")
  }

  return res.json()
}


/* ===================== */
/* CREATE */
/* ===================== */

export async function createProduct(data) {

  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

  if(!res.ok) {
    throw new Error("Ошибка создания продукта")
  }

  return res.json()
}


/* ===================== */
/* UPDATE */
/* ===================== */

export async function updateProduct(id, data) {

  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

  if(!res.ok) {
    throw new Error("Ошибка обновления продукта")
  }

  return res.json()
}


/* ===================== */
/* DELETE */
/* ===================== */

export async function deleteProduct(id) {

  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  })

  if(!res.ok) {
    throw new Error("Ошибка удаления продукта")
  }

  return true
}