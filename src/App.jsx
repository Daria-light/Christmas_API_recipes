import './App.css'
import FormFind from '../components/FormFind'
import MealList from '../components/MealList'
import { useState, useEffect } from 'react'

function App() {
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [notFound, setNotFound] = useState(false)
  const [meals, setMeals] = useState(() => {
    try {
      const json = JSON.parse(localStorage.getItem('meals'))

      return Array.isArray(json) ? json : []
    } catch {
      return []
    }
  })

  async function onSearch(name) {
    console.log(meals)
    setNotFound(false)
    setLoading(true)
    setError(null)

    name = name.trim()
    try {
      let url =
        name !== ''
          ? 'https://themealdb.com/api/json/v1/1/search.php?s=' +
            encodeURIComponent(name)
          : 'https://themealdb.com/api/json/v1/1/random.php'

      let res = await fetch(url)
      if (!res.ok) {
        throw new Error('Error of request' + res.status) //что это значит
      }
      let data = await res.json()
      console.log(data)
      const meal = data.meals?.[0]

      if (!meal) {
        setNotFound(true)
        return
      }

      setMeals((prev) => [
        meal,
        ...prev.filter((m) => m.idMeal !== meal.idMeal),
      ])
    } catch (err) {
      setError(err.message)
      console.log(err)
    } finally {
      setLoading(false)
    }

    // setMeals(data.meals[0])
  }

  useEffect(() => {
    localStorage.setItem('meals', JSON.stringify(meals))
  }, [meals])
  return (
    <>
      <div className="garland"></div>
      <h3>Hi again</h3>
      {error && <p className="p_status">Не удалось загрузить: {error}</p>}
      {loading && <p className="p_status">Загрузка…</p>}
      {notFound && <p className="p_status">Ничего не нашлось</p>}

      <FormFind error={error} loading={loading} onSearch={onSearch} />
      <MealList meals={meals} />
    </>
  )
}

export default App
