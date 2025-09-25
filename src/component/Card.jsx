import React from 'react'
import { NavLink } from 'react-router-dom'
import { deleteUser } from '../api/userService'

const Card = ({ id, name = "HEHE", address = "KL", email = "hehe@gmail.com" }) => {
  const handleDeleteUser = async () => {
    await deleteUser(id)
      .then(() => window.location.reload())
      .catch((error) => console.log(error))
  }
  return (
    <>
      <div className='bg-amber-100 flex flex-col gap-1 p-3 rounded-2xl'>
        <p className='font-light text-md'>{email}</p>
        <h1 className='font-bold text-2xl'>{name}</h1>
        <h3 className='mt-3'>{address}</h3>

        <NavLink to={`/edit/${id}`} className='flex bg-amber-400 py-2 rounded-2xl mt-2 hover:bg-amber-500 cursor-pointer items-center justify-center'>
          <button>Edit</button>
        </NavLink>

        <button className='flex bg-red-400 py-2 rounded-2xl mt-2 hover:bg-red-500 cursor-pointer items-center justify-center text-white' onClick={handleDeleteUser}>
          Delete
        </button>
      </div>
    </>
  )
}

export default Card