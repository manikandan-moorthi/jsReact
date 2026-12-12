import React from 'react'

export default function Greeting(props) {
  return (
    <div>
      <h1>Hello, {props.fn}, your age is {props.age}</h1>
    </div>
  )
}
