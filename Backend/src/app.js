import express from "express"
import cors from "cors"
import path from "path"

import productRoutes from "./routes/productRoutes.js"
import dishRoutes from "./routes/dishRoutes.js"


const app = express()

app.use(cors())
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true }))
app.use("/uploads", express.static("uploads"))

app.use("/api/products", productRoutes)
app.use("/api/dishes", dishRoutes)

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "recipe-book-api"
  })
})

app.use((req, res) => {
  res.status(404).json({
    error: "Маршрут не найден"
  })
})

app.use((err, req, res, next) => {

  console.error(err)

  res.status(500).json({
    error: "Внутренняя ошибка сервера"
  })

})


export default app