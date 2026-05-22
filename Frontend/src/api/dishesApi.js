const BASE_URL = "/api/dishes"


/* ===================== */
/* GET ALL */
/* ===================== */

export async function getDishes() {

  const res = await fetch(BASE_URL)

  if(!res.ok) {
    throw new Error("Ошибка загрузки блюд")
  }

  return res.json()
}


/* ===================== */
/* GET BY ID */
/* ===================== */

export async function getDishById(id) {

  const res = await fetch(`${BASE_URL}/${id}`)

  if(!res.ok) {
    throw new Error("Блюдо не найдено")
  }

  return res.json()
}


/* ===================== */
/* CREATE */
/* ===================== */

export async function createDish(data) {

  const res = await fetch(BASE_URL, {

    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)

  })

  if(!res.ok) {
    throw new Error("Ошибка создания блюда")
  }

  return res.json()
}


/* ===================== */
/* UPDATE */
/* ===================== */

export async function updateDish(id, data) {

  const res = await fetch(`${BASE_URL}/${id}`, {

    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)

  })

  if(!res.ok) {
    throw new Error("Ошибка обновления блюда")
  }

  return res.json()
}


/* ===================== */
/* DELETE */
/* ===================== */

export async function deleteDish(id) {

  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  })

  if(!res.ok) {
    throw new Error("Ошибка удаления блюда")
  }

  return true
}