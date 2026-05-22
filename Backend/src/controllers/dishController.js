import { PrismaClient } from "@prisma/client"
import { calculateKBJU } from "../utils/kbjuCalculator.js"
import { parseDishName } from "../utils/macroParser.js"

const prisma = new PrismaClient()

/* ========================= */
/* HELPERS */
/* ========================= */

function safeParseProducts(products) {
  if (!products) return []

  // если пришло строкой (multipart)
  if (typeof products === "string") {
    try {
      return JSON.parse(products)
    } catch {
      return []
    }
  }

  // если уже массив
  if (Array.isArray(products)) return products

  return []
}

/* ========================= */
/* GET ALL DISHES */
/* ========================= */

export async function getAll(req, res) {
  try {
    const dishes = await prisma.dish.findMany({
    include: {
      products: { include: { product: true } }
    }
  })

  const result = dishes.map(dish => {
    const kbju = calculateKBJU(
      dish.products.map(p => ({
        product: p.product,
        grams: p.grams
      }))
    )

    return {
      ...dish,
      ...kbju
    }
  })

  res.json(result)

  } catch (err) {
    res.status(500).json({ error: "Ошибка загрузки блюд" })
  }
}

/* ========================= */
/* GET ONE */
/* ========================= */

export async function getOne(req, res) {
  try {
    const { id } = req.params

    const dish = await prisma.dish.findUnique({
      where: { id },
      include: {
        products: {
          include: { product: true }
        }
      }
    })

    if (!dish) {
      return res.status(404).json({ error: "Блюдо не найдено" })
    }

    const kbju = calculateKBJU(
    dish.products.map(p => ({
      product: p.product,
      grams: p.grams
    }))
  )

  res.json({
    ...dish,
    ...kbju
  })

  } catch (err) {
    res.status(500).json({ error: "Ошибка получения блюда" })
  }
}

/* ========================= */
/* CREATE */
/* ========================= */

export async function create(req, res) {
  try {
    console.log("BODY:", req.body)
    let data = req.body
    const manualKbju =
      data.manualKbju === "true" || data.manualKbju === true

    const photo = req.file ? req.file.filename : null

    const parsed = parseDishName(data.name)

    if (parsed.category && !data.category) {
      data.category = parsed.category
    }

    data.name = parsed.name

    const rawProducts = safeParseProducts(data.products)

    // 🔥 ЗАГРУЖАЕМ ПРОДУКТЫ ИЗ БД
    const productsFromDb = await prisma.product.findMany({
      where: {
        id: {
          in: rawProducts.map(p => p.productId)
        }
      }
    })

    // 🔥 СКЛЕИВАЕМ
    const products = rawProducts.map(p => {
      const full = productsFromDb.find(x => x.id === p.productId)

      return {
        product: full,
        grams: Number(p.grams)
      }
    })
    console.log("RAW PRODUCTS:", data.products)
    let kbju

    try {
      kbju = calculateKBJU(products)
    } catch (e) {
      console.error("KBJU ERROR:", e)
      return res.status(500).json({
        error: "Ошибка расчёта КБЖУ",
        details: e.message
      })
    }

    const dish = await prisma.dish.create({
      data: {
        name: data.name,
        category: data.category,
        portionSize: Number(data.portionSize || 100),

        calories: kbju.calories,
        protein: kbju.protein,
        fat: kbju.fat,
        carbs: kbju.carbs,

        vegan: data.vegan === "true" || data.vegan === true,
        glutenFree: data.glutenFree === "true" || data.glutenFree === true,
        sugarFree: data.sugarFree === "true" || data.sugarFree === true,

        photos: photo,

        products: {
          create: rawProducts.map(p => ({
            productId: p.productId,
            grams: Number(p.grams)
          }))
        }
      },

      include: {
        products: true
      }
    })

    res.json(dish)

  } catch (err) {
    console.error(err)
    res.status(500).json({ error: "Ошибка создания блюда" })
  }
}

/* ========================= */
/* UPDATE */
/* ========================= */

export async function update(req, res) {
  try {
    const { id } = req.params
    let data = req.body

    const manualKbju =
      data.manualKbju === "true" || data.manualKbju === true

    const photo = req.file ? req.file.filename : undefined

    const parsed = parseDishName(data.name)

    if (parsed.category && !data.category) {
      data.category = parsed.category
    }

    data.name = parsed.name

    let rawProducts = []

    try {
      rawProducts =
        typeof data.products === "string"
          ? JSON.parse(data.products)
          : data.products || []
    } catch (e) {
      console.log("PRODUCT PARSE ERROR:", e)
      rawProducts = []
    }

    rawProducts = rawProducts
      .filter(p => p && p.productId && p.grams)
      .map(p => ({
        productId: p.productId,
        grams: Number(p.grams)
      }))

    // 🔥 ЗАГРУЖАЕМ ПРОДУКТЫ ИЗ БД
    const productsFromDb = await prisma.product.findMany({
      where: {
        id: {
          in: rawProducts.map(p => p.productId)
        }
      }
    })

    const products = rawProducts.map(p => {
      const full = productsFromDb.find(x => x.id === p.productId)

      if (!full) return null

      return {
        product: full,
        grams: Number(p.grams || 0)
      }
    }).filter(Boolean)

    let kbju

    if (manualKbju) {
      kbju = {
        calories: Number(data.calories || 0),
        protein: Number(data.protein || 0),
        fat: Number(data.fat || 0),
        carbs: Number(data.carbs || 0)
      }
    } else {
      kbju = calculateKBJU(products)
    }

    await prisma.dishProduct.deleteMany({
      where: { dishId: id }
    })

    await prisma.dishProduct.createMany({
      data: rawProducts.map(p => ({
        dishId: id,
        productId: p.productId,
        grams: Number(p.grams)
      }))
    })

    const dish = await prisma.dish.update({
      where: { id },

      data: {
        name: data.name,
        category: data.category,
        portionSize: Number(data.portionSize || 100),

        calories: kbju.calories,
        protein: kbju.protein,
        fat: kbju.fat,
        carbs: kbju.carbs,

        vegan: data.vegan === "true" || data.vegan === true,
        glutenFree: data.glutenFree === "true" || data.glutenFree === true,
        sugarFree: data.sugarFree === "true" || data.sugarFree === true,

        ...(photo ? { photos: photo } : {}),

        updatedAt: new Date()
      },
    
    })

    const updatedish = await prisma.dish.findUnique({
      where: { id },
      include: {
        products: {
          include: { product: true }
        }
      }
    })

    res.json(updatedish)

  } catch (err) {
    console.error(err)
    res.status(500).json({ error: "Ошибка обновления блюда" })
  }
}

/* ========================= */
/* DELETE */
/* ========================= */

export async function remove(req, res) {
  try {
    const { id } = req.params

    await prisma.$transaction([
      prisma.dishProduct.deleteMany({
        where: { dishId: id }
      }),

      prisma.dish.deleteMany({
        where: { id }
      })
    ])

    res.json({ success: true })

  } catch (err) {
    console.error("DELETE ERROR:", err)

    res.status(500).json({
      error: err.message
    })
  }
}