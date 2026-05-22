import { useMemo } from "react"

export default function useFilters(items, filters) {

  const filteredItems = useMemo(() => {

    if(!items) return []

    return items.filter(item => {

      /* ===================== */
      /* поиск */
      /* ===================== */

      const searchOk =
        !filters.search ||
        item.name
          .toLowerCase()
          .includes(filters.search.toLowerCase())


      /* ===================== */
      /* категория */
      /* ===================== */

      const categoryOk =
        !filters.category ||
        item.category === filters.category


      /* ===================== */
      /* флаги */
      /* ===================== */

      const veganOk =
        !filters.vegan ||
        item.vegan === true

      const glutenOk =
        !filters.glutenFree ||
        item.glutenFree === true

      const sugarOk =
        !filters.sugarFree ||
        item.sugarFree === true


      return (
        searchOk &&
        categoryOk &&
        veganOk &&
        glutenOk &&
        sugarOk
      )

    })

  },[items,filters])


  return filteredItems

}