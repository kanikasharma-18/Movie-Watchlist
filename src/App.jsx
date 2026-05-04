import { useEffect, useState } from 'react'
import './App.css'
import Movieitem from './Movieitem'

function App() {
  const [movies, setMovies]=useState([])
  const [input,setInput]=useState("")
  const [search,setSearch]=useState("")
  useEffect(()=>{
      const saved = localStorage.getItem("movies")
  if (saved) {
    setMovies(JSON.parse(saved))
  }},[])
  useEffect(()=>{
    localStorage.setItem("movies",JSON.stringify(movies))
  },[movies])
  // localStorage.setItem("movies",movies)
  // localStorage.getItem("movies")
  //derived state (compomnent render horha h to we dont need to add another state would be a bad practice)
  const filterMovies=movies.filter((movie)=>movie.title.toLowerCase().includes(search.toLowerCase().trim()))
  // console.log(input)
  function handleAddMovie(){
    if (!input.trim()){
      return
    }
    let movie={
      id: crypto.randomUUID(),
      title:input.trim(),
      watchedStatus:false
    }
    setMovies([...movies,movie])
    console.log(movies)
    setInput("");
  }

  return (
    <div>
    <h1>🎬 Movies Watchlist</h1>
    <input type='text' placeholder='Add movie...' onChange={(e)=>{ setInput(e.target.value)}} value={input}/> 
    <ul>
      {movies.map((movie)=>{
       return (<Movieitem 
        movie={movie}
        key={movie.id}
        />)
      })}
    </ul>
    <button onClick={handleAddMovie}>ADD</button>
    <button onClick={() => {
      setMovies([])
      setInput("")
      setSearch("")
      localStorage.removeItem("movies")
    }}>Reset</button>
    <br />
    <input 
    type="text"
    placeholder='Seach movie...'
    onChange={(e)=>setSearch(e.target.value)} 
    value={search}
    />
    <ul>
      {filterMovies.map((movie)=>{
       return (<Movieitem 
        movie={movie}
        key={movie.id}
        />)
      })}
    </ul>
    </div>
  )
}
export default App
