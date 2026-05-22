import app from "./app.js"
import express from "express"

app.use("/uploads", express.static("uploads"))

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {

  console.log("===================================")
  console.log(`🚀 Server started on port ${PORT}`)
  console.log(`📡 API: http://localhost:${PORT}/api`)
  console.log(`❤️  Health: http://localhost:${PORT}/health`)
  console.log("===================================")

})

process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err)
})

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err)
  process.exit(1)
})