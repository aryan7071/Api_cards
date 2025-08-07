import { useState , useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [cards, setCard] = useState([])

  const fetchdata = async ()=>{
    let a = await fetch("https://jsonplaceholder.typicode.com/posts")
    let data = await a.json()
    console.log(data)
    setCard(data)
  }

  useEffect(() => {
    fetchdata()
    }
  , [])
  

  return (
    <>
    <Navbar/>
    <div className="container">
      {cards.map((card)=>{
        return <div key={card.id} className="card">
          <h1>{card.title}</h1>
          <p>{card.body}</p>
          <span>By: UserId:{card.userid} </span>
      </div>
      })}
      
    </div>
    </>
  )
}

export default App
