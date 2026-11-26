import React from 'react'

export default function Card(props) {
  const {title,children} = props
  return (
    <div>
        <h3>{title}</h3>
        <div>{children}</div>
    </div>
  )
}
