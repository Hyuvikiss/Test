export function calculateKBJU(products) {
  if (!Array.isArray(products) || products.length === 0) {
    return {
      calories: 0,
      protein: 0,
      fat: 0,
      carbs: 0
    }
  }

  return products.reduce(
    (acc, item) => {
      const p = item.product
      const grams = Number(item.grams || 0) / 100

      if (!p) return acc

      acc.calories += (p.calories || 0) * grams
      acc.protein += (p.protein || 0) * grams
      acc.fat += (p.fat || 0) * grams
      acc.carbs += (p.carbs || 0) * grams

      return acc
    },
    { calories: 0, protein: 0, fat: 0, carbs: 0 }
  )
}