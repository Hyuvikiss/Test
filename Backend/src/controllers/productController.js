import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()


/* ========================= */
/* GET ALL PRODUCTS */
/* ========================= */

export async function getAll(req, res) {

  try {

    const products = await prisma.product.findMany()

    res.json(products)

  } catch (err) {
    res.status(500).json({ error: "Ошибка загрузки продуктов" })
  }
}


/* ========================= */
/* GET PRODUCT BY ID */
/* ========================= */

export async function getOne(req, res) {

  try {

    const { id } = req.params

    const product = await prisma.product.findUnique({
      where: { id }
    })

    if (!product) {
      return res.status(404).json({ error: "Продукт не найден" })
    }

    res.json(product)

  } catch (err) {
    res.status(500).json({ error: "Ошибка получения продукта" })
  }
}


/* ========================= */
/* CREATE PRODUCT */
/* ========================= */

export async function create(req, res) {
  try {
    const data = req.body

    const image = req.file ? req.file.filename : null

    const protein = Number(data.protein || 0)
    const fat = Number(data.fat || 0)
    const carbs = Number(data.carbs || 0)

    if (protein + fat + carbs > 100) {
      return res.status(400).json({
        error: "Сумма БЖУ не может превышать 100"
      })
    }

    const product = await prisma.product.create({
      data: {
        name: data.name,
        category: data.category,
        cookingType: data.cookingType,

        composition: data.composition,

        vegan: data.vegan === "true" || data.vegan === true,
        glutenFree: data.glutenFree === "true" || data.glutenFree === true,
        sugarFree: data.sugarFree === "true" || data.sugarFree === true,

        photos: image || null,

        protein,
        fat,
        carbs,
        calories: Number(data.calories || 0),
      }
    })

    res.json(product)

  } catch (err) {
    console.error(err)
    res.status(500).json({ error: "Ошибка создания продукта" })
  }
}

export async function update(req, res) {
  try {
    const { id } = req.params
    const data = req.body

    const image = req.file ? req.file.filename : null

    const protein = Number(data.protein || 0)
    const fat = Number(data.fat || 0)
    const carbs = Number(data.carbs || 0)

    if (protein + fat + carbs > 100) {
      return res.status(400).json({
        error: "Сумма БЖУ не может превышать 100"
      })
    }

    // 🔥 ДОБАВИЛИ ЗАГРУЗКУ СУЩЕСТВУЮЩЕГО ПРОДУКТА
    const existing = await prisma.product.findUnique({
      where: { id }
    })

    if (!existing) {
      return res.status(404).json({
        error: "Продукт не найден"
      })
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        name: data.name ?? "",
        category: data.category || "MEAT",
        cookingType: data.cookingType || "READY",
        composition: data.composition || "",

        vegan: data.vegan === "true" || data.vegan === true,
        glutenFree: data.glutenFree === "true" || data.glutenFree === true,
        sugarFree: data.sugarFree === "true" || data.sugarFree === true,

        // ✔ теперь existing существует
        photos: image ? image : existing.photos,

        protein,
        fat,
        carbs,
        calories: Number(data.calories || 0),
        updatedAt: new Date() // 👈 ВАЖНО
      }
    })

    return res.json(product)

  } catch (err) {
    console.error("🔥 UPDATE ERROR FULL:", err)

    return res.status(500).json({
      error: "Ошибка обновления продукта",
      details: err.message
    })
  }
}


/* ========================= */
/* DELETE PRODUCT */
/* ========================= */

export async function remove(req, res) {

  try {

    const { id } = req.params

    // проверяем используется ли продукт в блюдах
    const usedInDishes = await prisma.dishProduct.findMany({
      where: { productId: id },
      include: { dish: true }
    })

    if (usedInDishes.length > 0) {

      return res.status(400).json({
        error: "Нельзя удалить продукт, он используется в блюдах",
        dishes: usedInDishes.map(d => d.dish.name)
      })

    }

    await prisma.product.delete({
      where: { id }
    })

    res.json({ success: true })

  } catch (err) {
    res.status(500).json({ error: "Ошибка удаления продукта" })
  }
}