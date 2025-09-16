import React, { useEffect } from 'react'
import { useRef, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { v4 as uuidv4 } from 'uuid';
const Manager = () => {

    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        console.log(passwords)
        setPasswordArray(passwords)

    }
    useEffect(() => {

        getPasswords()


    }, [])

    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark"
        });
        navigator.clipboard.writeText(text);
    };


    const showPassword = () => {
        passwordRef.current.type = "text"

        if (ref.current.src.includes("icons/visible.png")) {
            ref.current.src = "icons/hidden.png"
            passwordRef.current.type = "text"
        }
        else {

            ref.current.src = "icons/visible.png"
            passwordRef.current.type = "password"
        }


    }
    const savePassword = async () => {
        if (form.site.length >= 3 && form.username.length >= 3 && form.password.length >= 3) {

            // If any such id exists in db , delte it

            await fetch('http://localhost:3000/', { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: form.id }) })

            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }]);
            await fetch('http://localhost:3000/', { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })
            // localStorage.setItem("passwords", JSON.stringify(updatedArray));
            // console.log(updatedArray);

            setform({ site: "", username: "", password: "" });



        }
        else {
            alert(" Minimum length 3 characters required for all fields!");
        }
    };

    const deletePassword = async (id) => {
        console.log("Deleting password with id", id)
        let c = confirm("Do you really want to delete this password?")
        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            let res = await fetch('http://localhost:3000/', { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) })
        }
    }
    const editPassword = (id) => {
        console.log("Editing password with id", id)
        setform({ ...passwordArray.filter(i => i.id === id)[0], id: id })
        setPasswordArray(passwordArray.filter(item => item.id !== id))

    }
    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={true}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />


            <div className=" md:mycontainer p-2 pt-3  min-h-[80.2vh] ">
                <h1 className='text-4xl font-bold text-center text-black'>
                    <span className='text-black'>&lt;</span>
                    Pass
                    <span className='text-black'>OP/&gt;</span>
                </h1>
                <p className='text-lg text-black text-center'>Your Own password manager</p>

                <div className='text-black flex flex-col items-center p-4 gap-3'>
                    <input value={form.site} onChange={handleChange} className='rounded-full w-full border  text-black bg-white px-4 py-1' placeholder='Enter website URL' type="text" name="site" id="site" />

                    <div className=" flex  flex-col w-full  gap-3 ">
                        <input value={form.username} onChange={handleChange} className='  rounded-full border  text-black bg-white px-4 py-1' placeholder='Enter username' type="text" name="username" id="usaername" />

                        <div className='relative w-full  '>

                            <input ref={passwordRef} value={form.password} onChange={handleChange} className=' w-full  rounded-full border border-black text-black bg-white px-4 py-1' placeholder='Enter password' type="password" name="password" id="password" />
                            <span className="absolute right-2 top-0.5 cursor-pointer " onClick={showPassword}>
                                <img ref={ref} src="/icons/visible.png" className='p-1 ' width={30} alt="eye" />
                            </span>
                        </div>

                    </div>
                    <button onClick={savePassword} className=' cursor-pointer gap-2 text-white bg-black hover:bg-gray-800 flex justify-center items-center rounded-full px-4 py-1 w-fit'>Save Password
                        <lord-icon
                            src="https://cdn.lordicon.com/vjgknpfx.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#ffffff,secondary:#ffffff"
                        >
                        </lord-icon>

                    </button>

                </div>
                <div className="passwords md:px-3">
                    <h2 className='font-bold text-black text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div> No Passwords to show</div>}
                    {passwordArray.length != 0 &&
                        <table className="table-auto w-full mb-5  rounded-md overflow-hidden ">

                            <thead className='bg-black text-white py-1 '>
                                <tr>
                                    <th className='py-1'>Site</th>
                                    <th className='py-1'>Username</th>
                                    <th className='py-1'>Passwords</th>
                                    <th className='py-1'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='bg-blue-200'>
                                {passwordArray.map((item, index) => (
                                    <tr key={index}>
                                        <td className='  text-center py-2'>
                                            <div className='flex justify-center items-center'>
                                                <span>{item.site}</span>

                                                <div> <img src="/icons/copy.png" className=' copy w-5 cursor-pointer mx-2 ' onClick={() => { copyText(item.site) }} alt="copy" />
                                                </div></div>


                                        </td>


                                        <td className='  py-2'>
                                            <div className='flex justify-center items-center '>
                                                <span>{item.username}</span>
                                                <div> <img src="/icons/copy.png" className=' copy w-5 cursor-pointer mx-2 ' onClick={() => { copyText(item.username) }} alt="copy" />
                                                </div></div>


                                        </td>

                                        <td className='  py-2'>
                                            <div className='flex justify-center items-center '>
                                                <span>{"*".repeat(item.password.length)}</span>
                                                <div> <img src="/icons/copy.png" className=' copy w-5 cursor-pointer m-2 ' onClick={() => { copyText(item.password) }} alt="copy" />
                                                </div>  </div>

                                        </td>
                                        <td className=' text-center py-2'>
                                            <span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}>
                                                <lord-icon className='w-6'
                                                    src="https://cdn.lordicon.com/exymduqj.json"
                                                    trigger="hover"
                                                    stroke="bold"
                                                    colors="primary:#121331,secondary:#000000"
                                                >
                                                </lord-icon>
                                            </span>
                                            <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}>
                                                <lord-icon className='w-6'
                                                    src="https://cdn.lordicon.com/jzinekkv.json"
                                                    trigger="hover"
                                                    stroke="bold"
                                                    colors="primary:#121331,secondary:#000000"
                                                >
                                                </lord-icon>
                                            </span>
                                        </td>


                                    </tr>
                                ))}

                            </tbody>
                        </table>}



                </div>
            </div >
        </>
    )
}

export default Manager