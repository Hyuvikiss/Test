export default function SearchBar({value, onChange}) {

  return (
    <input
      placeholder="Поиск..."
      value={value}
      onChange={(e)=>onChange(e.target.value)}
    />
  )
}