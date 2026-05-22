import { PrismaClient } from "@prisma/client"
import { calculateKBJU } from "../utils/kbjuCalculator.js"
import { parseDishName } from "../utils/macroParser.js"

const prisma = new PrismaClient()


/* ========================= */
/* GET ALL */
/* ========================= */

export async function getAllDishes() {

  return prisma.dish.findMany({
    include: {
      products: {
        include: { product: true }
      }
    }
  })

}


/* ========================= */
/* GET ONE */
/* ========================= */

export async function getDishById(id) {

  return prisma.dish.findUnique({
    where: { id },
    include: {
      products: {
        include: { product: true }
      }
    }
  })

}


/* ========================= */
/* CREATE */
/* ========================= */

export async function createDish(data) {

  data = applyMacro(data)

  const kbju = calculateKBJU(data.products)

  return prisma.dish.create({

    data: {
      name: data.name,
      category: data.category,
      portionSize: data.portionSize,

      calories: kbju.calories,
      protein: kbju.protein,
      fat: kbju.fat,
      carbs: kbju.carbs,

      vegan: data.vegan || false,
      glutenFree: data.glutenFree || false,
      sugarFree: data.sugarFree || false,

      products: {
        create: data.products.map(p => ({
          productId: p.productId,
          grams: p.grams
        }))
      }
    },

    include: {
      products: true
    }

  })

}


/* ========================= */
/* UPDATE */
/* ========================= */

export async function updateDish(id, data) {

  data = applyMacro(data)

  const kbju = calculateKBJU(data.products)

  await prisma.dishProduct.deleteMany({
    where: { dishId: id }
  })

  return prisma.dish.update({

    where: { id },

    data: {

      name: data.name,
      category: data.category,
      portionSize: data.portionSize,

      calories: kbju.calories,
      protein: kbju.protein,
      fat: kbju.fat,
      carbs: kbju.carbs,

      vegan: data.vegan,
      glutenFree: data.glutenFree,
      sugarFree: data.sugarFree,

      products: {
        create: data.products.map(p => ({
          productId: p.productId,
          grams: p.grams
        }))
      }

    },

    include: {
      products: true
    }

  })

}


/* ========================= */
/* DELETE */
/* ========================= */

export async function deleteDish(id) {

  await prisma.dishProduct.deleteMany({
    where: { dishId: id }
  })

  return prisma.dish.delete({
    where: { id }
  })

}


/* ========================= */
/* MACRO HANDLER */
/* ========================= */

function applyMacro(data) {

  const parsed = parseDishName(data.name)

  if (parsed.category && !data.category) {
    data.category = parsed.category
  }

  data.name = parsed.name

  return data

}