import React from 'react'
import { useState } from 'react'
import './FormFind.css'

function formFind({ loading, Error, onSearch }) {
  const [name, setName] = useState('')
  function inputHandler(e) {
    setName(e.target.value)
  }
  function submitForm(e) {
    e.preventDefault()
    setName('')
    console.log(name)
    onSearch(name)
  }
  return (
    <div className="findForm">
      <form action="#" onSubmit={(e) => submitForm(e)}>
        <input
          type="text"
          placeholder="Input text for find your dish.."
          value={name}
          onChange={(e) => inputHandler(e)}
          className="inputFind"
        />
        <button className="buttonFind" disabled={loading ? true : false}>
          find
        </button>
      </form>
    </div>
  )
}

export default formFind
