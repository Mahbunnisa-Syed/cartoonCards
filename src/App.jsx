import React from 'react'
import Section1 from './components/section1'
import Section2 from './components/section2'

const App = () => {
  const user = [
    {
      id:1,
      imageUrl:"https://w0.peakpx.com/wallpaper/654/216/HD-wallpaper-tom-jerry-tom-jerry-cartoon-pic-thumbnail.jpg",
      number:1,
      button:"Watch Now",
    },
    {
      id:2,
      imageUrl:"https://m.media-amazon.com/images/M/MV5BZWY2YWM1NzItMTM4OC00OWExLTkxZGItNzNmYzI4MmFiYjVmXkEyXkFqcGc@._V1_.jpg",
      number:2,
      button:"Watch Now",
    },
    {
      id:3,
      imageUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_dcXchyAZSl8zURPqgvJjg5HGSLE4MqXFg9EJD5BRNaSk5u_aLMtoQnU&s=10",
      number:3,
      button:"Watch Now",
    },
    {
      id:4,
      imageUrl:"https://m.media-amazon.com/images/I/81ekScN9bPL._AC_UF1000,1000_QL80_.jpg",
      number:4,
      button:"Watch Now",
    },
    {
      id:5,
      imageUrl:"https://m.media-amazon.com/images/M/MV5BZDhmY2Y1ZTItM2U3OS00MzgzLWEwNDUtODRhMGRkMDJlMzU3XkEyXkFqcGc@._V1_.jpg",
      number:5,
      button:"Watch Now",
    },
    {
      id:6,
      imageUrl:"https://m.media-amazon.com/images/M/MV5BNWI2ZjUwZGQtYTBhYS00MTg2LTlkZTUtOTNmYjI0MDllN2QwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      number:6,
      button:"Watch Now",
    }
  ]
  return (
  <div>
    <Section1  user={user}/>
    <Section2 />
  </div>
  )
}

export default App