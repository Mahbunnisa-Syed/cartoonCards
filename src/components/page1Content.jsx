import React from 'react'
import LeftContent from './leftContent'
import RightContent from './rightContent'
const Page1Content = (props) => {
  return (
    <div className="pb-20 pt-6 h-[96vh] px-18 flex items-center gap-10">
        <LeftContent />
        <RightContent user={props.user}/>
    </div>
  )
}

export default Page1Content