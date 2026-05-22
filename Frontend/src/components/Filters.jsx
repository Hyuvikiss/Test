export default function Filters({filters, setFilters}) {

  return (
    <div>

      <select
        onChange={(e)=>setFilters({...filters, category:e.target.value})}
      >
        <option value="">Все категории</option>
        <option value="MEAT">Мясо</option>
        <option value="VEGETABLES">Овощи</option>
      </select>

      <label>
        <input
          type="checkbox"
          onChange={e=>setFilters({...filters, vegan:e.target.checked})}
        />
        Веган
      </label>

    </div>
  )
}