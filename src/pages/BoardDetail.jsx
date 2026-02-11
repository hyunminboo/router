import React from 'react'
import { useParams } from 'react-router-dom'

const BoardDetail = () => {
  const { id } = useParams()

  return (
    <section>Boarddetail</section>
  )
}

export default BoardDetail