import React from 'react'

const Button = ({ title, isi }) => {
  // console.log(props)

  return (
    <>
      <a>{isi}</a>
      <button className='btn'>{title}</button>
    </>


  )
}

export default Button
