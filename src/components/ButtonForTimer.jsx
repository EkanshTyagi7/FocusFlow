import React from 'react'

const ButtonForTimer = ({text,classname,onclick,value}) => {
  return (
    <div>
      <button className={classname} onClick={()=>onclick(value)}>{text}</button>
    </div>
  )
}

export default ButtonForTimer
