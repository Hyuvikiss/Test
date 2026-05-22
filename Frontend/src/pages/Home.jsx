import React from "react"
import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div style={styles.container}>
      
      <h1 style={styles.title}>🍽 Книга рецептов</h1>
      <p style={styles.subtitle}>
        Управляй продуктами и блюдами с автоматическим расчётом КБЖУ
      </p>

      <div style={styles.grid}>
        
        <div style={styles.card}>
          <h2>🥦 Продукты</h2>
          <p>Добавляй, редактируй и фильтруй продукты</p>
          <Link style={styles.button} to="/products">
            Перейти
          </Link>
        </div>

        <div style={styles.card}>
          <h2>🍽 Блюда</h2>
          <p>Создавай блюда с автоматическим расчётом КБЖУ</p>
          <Link style={styles.button} to="/dishes">
            Перейти
          </Link>
        </div>

      </div>

    </div>
  )
}

const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial",
    textAlign: "center",
    background: "#f6f7fb",
    minHeight: "100vh"
  },
  title: {
    fontSize: "40px",
    marginBottom: "10px"
  },
  subtitle: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "40px"
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  },
  card: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    width: "280px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
  },
  button: {
    display: "inline-block",
    marginTop: "15px",
    padding: "10px 20px",
    background: "#4CAF50",
    color: "white",
    textDecoration: "none",
    borderRadius: "8px"
  },
  footer: {
    marginTop: "50px",
    color: "#888"
  }
}