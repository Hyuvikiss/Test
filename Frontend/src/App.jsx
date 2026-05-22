import React from "react"
import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import ProductsPage from "./pages/ProductsPage"
import ProductForm from "./pages/ProductForm"
import DishesPage from "./pages/DishesPage"
import ProductView from "./pages/ProductView"
import ProductEdit from "./pages/ProductEdit"
import DishForm from "./pages/DishForm"
import DishView from "./pages/DishView"
import DishEdit from "./pages/DishEdit"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/new" element={<ProductForm />} />
      <Route path="/products/:id" element={<ProductView />} />
      <Route path="/products/:id/edit" element={<ProductEdit />} />
      <Route path="/dishes" element={<DishesPage />} />
      <Route path="/dishes/new" element={<DishForm />} />
      <Route path="/dishes/:id" element={<DishView />} />
      <Route path="/dishes/edit/:id" element={<DishEdit />} />
    </Routes>
  )
}