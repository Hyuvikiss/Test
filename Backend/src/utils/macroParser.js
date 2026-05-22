export function parseDishName(name) {

  const macros = {
    "!десерт": "DESSERT",
    "!первое": "FIRST",
    "!второе": "SECOND",
    "!напиток": "DRINK",
    "!салат": "SALAD",
    "!суп": "SOUP",
    "!перекус": "SNACK"
  }

  for (const macro in macros) {
    if (name.includes(macro)) {
      return {
        category: macros[macro],
        name: name.replace(macro, "").trim()
      }
    }
  }

  return { category: null, name }
}