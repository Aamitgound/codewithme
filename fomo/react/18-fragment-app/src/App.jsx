import React from 'react'
import './App.css'

function App() {
  let foodItems = ["dal","green","vegetable" ,"doti","Roti","salad","milk","Ghee"];
  return (
    <>
      <h1>helthy food</h1>
      {foodItems === 0 ? <h3>i am still hungry</h3> : null}
      <ul className='list-group'>
        {foodItems.map((item) =>
          <li key={item} className='list-group-item'>{item}</li>
        )}
      </ul>

    </>
    );
  
}

export default App
