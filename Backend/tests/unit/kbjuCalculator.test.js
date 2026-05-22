import { describe, test, expect } from "vitest"
import { calculateKBJU } from "../../src/utils/kbjuCalculator"

describe("calculateKBJU", () => {

  test("EC: correctly calculates KBJU for normal dish", () => {
    const dish = {
      products: [
        {
          grams: 100,
          product: {
            calories: 200,
            protein: 10,
            fat: 5,
            carbs: 20
          }
        }
      ]
    }

    const result = calculateKBJU(dish.products)

    expect(result.calories).toBe(200)
    expect(result.protein).toBe(10)
    expect(result.fat).toBe(5)
    expect(result.carbs).toBe(20)
  })

  test("EC: multiple products aggregation", () => {
    const result = calculateKBJU([
      {
        grams: 100,
        product: {
          calories: 100,
          protein: 10,
          fat: 5,
          carbs: 20
        }
      },
      {
        grams: 200,
        product: {
          calories: 50,
          protein: 5,
          fat: 2,
          carbs: 10
        }
      }
    ])

    expect(result.calories).toBe(200) 
    expect(result.protein).toBe(20)   
    expect(result.fat).toBe(9)        
    expect(result.carbs).toBe(40)     
  })

  test("Robustness: missing product object", () => {
    const result = calculateKBJU([
      {
        grams: 100,
        product: null
      }
    ])

    expect(result).toEqual({
      calories: 0,
      protein: 0,
      fat: 0,
      carbs: 0
    })
  })

  test("Robustness: undefined grams treated as 0", () => {
    const result = calculateKBJU([
      {
        grams: undefined,
        product: {
          calories: 100,
          protein: 10,
          fat: 10,
          carbs: 10
        }
      }
    ])

    expect(result.calories).toBe(0)
  })

  test("Robustness: string numbers should work", () => {
    const result = calculateKBJU([
      {
        grams: "100",
        product: {
          calories: "200",
          protein: "10",
          fat: "5",
          carbs: "20"
        }
      }
    ])

    expect(result.calories).toBe(200)
  })

  test("Safety: negative values are handled", () => {
    const result = calculateKBJU([
      {
        grams: -100,
        product: {
          calories: 100,
          protein: 10,
          fat: 10,
          carbs: 10
        }
      }
    ])

    expect(result.calories).toBeLessThanOrEqual(0)
  })

  test("Robustness: missing nutrient fields", () => {
    const result = calculateKBJU([
      {
        grams: 100,
        product: {
          calories: undefined,
          protein: undefined,
          fat: undefined,
          carbs: undefined
        }
      }
    ])

    expect(result).toEqual({
      calories: 0,
      protein: 0,
      fat: 0,
      carbs: 0
    })
  })

  test("Precision: floating point accuracy", () => {
    const result = calculateKBJU([
      {
        grams: 33.33,
        product: {
          calories: 100,
          protein: 10,
          fat: 10,
          carbs: 10
        }
      }
    ])

    expect(result.calories).toBeCloseTo(33.33)
  })

  test("EC: empty dish returns zero", () => {
    const result = calculateKBJU([])

    expect(result).toEqual({
      calories: 0,
      protein: 0,
      fat: 0,
      carbs: 0
    })
  })

  test("Boundary: zero grams", () => {
    const result = calculateKBJU([
      {
        grams: 0,
        product: {
          calories: 999,
          protein: 999,
          fat: 999,
          carbs: 999
        }
      }
    ])

    expect(result.calories).toBe(0)
  })

  test("Boundary: large values", () => {
    const result = calculateKBJU([
      {
        grams: 1000,
        product: {
          calories: 1000,
          protein: 100,
          fat: 100,
          carbs: 100
        }
      }
    ])

    expect(result.calories).toBe(10000)
  })

  test("Safety: null input", () => {
    const result = calculateKBJU(null)

    expect(result).toEqual({
      calories: 0,
      protein: 0,
      fat: 0,
      carbs: 0
    })
  })
})