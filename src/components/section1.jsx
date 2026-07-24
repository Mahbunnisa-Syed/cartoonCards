import React from 'react'
import Navbar from './navbar'
import Page1Content from './page1Content'

const Section1 = (props) =>{
  return (
    <div className="h-screen w-full">
        <Navbar />
        <Page1Content user={props.user}/>
    </div>
  )
}

export default Section1