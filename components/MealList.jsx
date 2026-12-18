import React from 'react'
import MealCard from './MealCard'

function MealList({ meals }) {
  return (
    <div className="mealList">
      {meals.map((meal) => {
        return (
          <MealCard
            key={meal.idMeal}
            mealName={meal.strMeal}
            mealImage={meal.strMealThumb}
            mealInfo={meal.strInstructions}
          />
        )
      })}
    </div>
  )
}

export default MealList
