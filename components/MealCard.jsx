import React from 'react'
import { useState } from 'react'

function MealCard({ mealName, mealImage, mealInfo }) {
  let [info, setInfo] = useState(false)
  function handleClick(meal) {
    setInfo(!info)
  }
  return (
    <div className="mealCard" onClick={handleClick}>
      <img className="mealImage" src={mealImage} alt={mealName} />
      <p>{mealName}</p>
      {info && <p>{mealInfo}</p>}
    </div>
  )
}

export default MealCard
