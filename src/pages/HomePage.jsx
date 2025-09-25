import React from 'react'
import Card from '../component/Card'
import { getUsers, createUser } from "../api/userService"
import { useEffect, useState } from 'react'


const HomePage = () => {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");

    useEffect(() => {
        getUsers()
            .then((res) => setUsers(res.data))
            .catch((error) => console.log(error));
    }, []);


    const handleCreateUser = (e) => {
        e.preventDefault();
        const user = {
            name,
            email,
            address
        }

        createUser(user)
            .then((res) => setUsers([...users, res.data]))
            .catch((error) => console.log(error))
    }

    return (
        <>
            <div className='flex justify-center mt-5'>
                <form onSubmit={handleCreateUser}>
                    <div className="flex flex-col gap-3 w-sm p-4">
                        <input className='border p-1' type="text" onChange={(e) => setName(e.target.value)} placeholder='Name' required />
                        <input className='border p-1' type="email" onChange={(e) => setEmail(e.target.value)} placeholder='Email' required />
                        <input className='border p-1' type="text" onChange={(e) => setAddress(e.target.value)} placeholder='Address' required />
                        <button type='submit' className='bg-amber-500 text-white py-2'>Submit</button>
                    </div>
                </form>
            </div>

            <div className='grid grid-cols-2 gap-3 m-10'>
                {users.map((user) => (
                    <Card key={user.email} id={user.id} name={user.name} address={user.address} email={user.email} />
                ))}
            </div>
        </>
    )
}

export default HomePage