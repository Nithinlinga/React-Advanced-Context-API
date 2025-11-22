import React, { useEffect, useState } from 'react'

const Form = () => {
    const [loginForm,setLoginForm]=useState({username:"",password:"",location:"",contactNo:"",emailId:""})
    const [erros,setErrors]=useState({});

const validate = () => {
    const newErrors = {};

    if (!loginForm.username.trim()) {
        newErrors.username = "Username is Required";
    } else if (!/^[A-Za-z][A-Za-z0-9]{4,9}$/.test(loginForm.username)) {
        newErrors.username = "Username should start with a letter and be 5 to 10 characters long";
    }

    if (!loginForm.password.trim()) {
        newErrors.password = "Password is Required";
    } else if (!/^(?=.*[A-Za-z])(?=.*\d)(?=.*[#@!]).{5,}$/.test(loginForm.password)) {
        newErrors.password = "Password should contain 1 letter, 1 digit, 1 special character (#@!), and be at least 5 characters";
    }

    if (!loginForm.contactNo) {
    newErrors.contact = "Contact is required";
}

     else if (!/^[0-9]+$/.test(loginForm.contactNo)) {
        newErrors.contact = "Contact should only contain numbers";
    }

    if (!loginForm.emailId.trim()) {
        newErrors.email = "Email is required";
    } else if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(loginForm.emailId)) {
        newErrors.email = "Enter a valid email";
    }

    if (!loginForm.location.trim()) {
        newErrors.location = "Location is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};

    const handleSubmit=(e)=>{
        e.preventDefault();
        if(validate()){
            // alert("Form Submitted")
            setLoginForm({username:" ",password:""})
        }
        else{
            // alert("Form cannot be submitted")
            // setErrors({})
        }
    }
    const handleChange=(e)=>{
        const {name,value}=e.target;
        setLoginForm((prev)=>({
            ...prev,
            [name]:value
        }))
    }
  return (
    <>
        <h1>Login Form</h1>
        <form onSubmit={handleSubmit}>
            <div>
            username
            <input type="text" name="username" id="u" onChange={handleChange} />
            <span>{erros.username}</span>
            </div>
                <div>

            password
            <input type="password" name="password" id="p" onChange={handleChange} />
            <span>{erros.password}</span>
                </div>
                <div>Location
                    <select name="location" id="loc">
                        <option value="">select</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Bengaluru">Bengaluru</option>
                        <option value="Chennai">Chennai</option>
                    </select>
                    <span>{erros.location}</span>
                </div>
                <div>
                    Contact
                    <input type="number" name='contactNo' value={loginForm.contactNo} placeholder='Enter your mobile Number' />
                    <span>{erros.contact}</span>
                </div>
                <div>
                    Email
                    <input type="text" name='emailId' placeholder='Enter your Email Id' />
                    <span>{erros.email}</span>
                </div>
            <button>Login Now</button>
        </form>
    </>
  )
}

export default Form