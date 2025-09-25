import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getUserById, updateUser } from '../api/userService'

const EditPage = () => {

    const navigate = useNavigate();

    const { id } = useParams();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");

    useEffect(() => {
        const fetchUser = getUserById(id)
            .then((res) => {
                setName(res.data.name);
                setEmail(res.data.email);
                setAddress(res.data.address);
            })
            .catch((error) => console.log(error));
    }, [])

    const handleUpdateUser = (e) => {
        e.preventDefault();
        const updatedUser = {
            name,
            email,
            address
        }

        updateUser(id, updatedUser)
            .then(() => navigate("/"))
            .catch((error) => console.log(error))
    }

    return (
        <>
            <div className='flex justify-center mt-5'>
                <form onSubmit={handleUpdateUser}>
                    <div className="flex flex-col gap-3 w-sm p-4">
                        <input className='border p-1' type="text" onChange={(e) => setName(e.target.value)} value={name} placeholder='Name' required />
                        <input className='border p-1' type="email" onChange={(e) => setEmail(e.target.value)} value={email} placeholder='Email' required />
                        <input className='border p-1' type="text" onChange={(e) => setAddress(e.target.value)} value={address} placeholder='Address' required />
                        <button type='submit' className='bg-amber-500 text-white py-2'>Submit</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default EditPage