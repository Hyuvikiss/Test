export default function ProductCard({product}) {

  return (
    <div className="card">

      <h3>{product.name}</h3>

      <p>Ккал: {product.calories}</p>
      <p>Белки: {product.protein}</p>
      <p>Жиры: {product.fat}</p>
      <p>Углеводы: {product.carbs}</p>

      <div>
        {product.vegan && <span>🌱 Веган</span>}
        {product.glutenFree && <span>Без глютена</span>}
        {product.sugarFree && <span>Без сахара</span>}
      </div>

    </div>
  )
}