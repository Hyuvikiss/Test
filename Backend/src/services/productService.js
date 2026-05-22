import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()


/* ========================= */
/* GET ALL */
/* ========================= */

export async function getAllProducts() {
  return prisma.product.findMany()
}


/* ========================= */
/* GET ONE */
/* ========================= */

export async function getProductById(id) {

  return prisma.product.findUnique({
    where: { id }
  })

}


/* ========================= */
/* CREATE */
/* ========================= */

export async function createProduct(data) {

  validateKBJU(data)

  return prisma.product.create({
    data
  })

}


/* ========================= */
/* UPDATE */
/* ========================= */

export async function updateProduct(id, data) {

  validateKBJU(data)

  return prisma.product.update({
    where: { id },
    data
  })

}


/* ========================= */
/* DELETE (SAFE) */
/* ========================= */

export async function deleteProduct(id) {

  const used = await prisma.dishProduct.findMany({
    where: { productId: id }
  })

  if (used.length > 0) {

    const dishes = await prisma.dish.findMany({
      where: {
        id: { in: used.map(u => u.dishId) }
      }
    })

    throw {
      message: "Продукт используется в блюдах",
      dishes: dishes.map(d => d.name)
    }

  }

  return prisma.product.delete({
    where: { id }
  })

}


/* ========================= */
/* VALIDATION */
/* ========================= */

function validateKBJU(data) {

  const sum = Number(data.protein) + Number(data.fat) + Number(data.carbs)

  if (sum > 100) {
    throw new Error("Сумма БЖУ не может превышать 100")
  }

}