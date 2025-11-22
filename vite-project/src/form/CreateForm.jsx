import React from 'react'
import { useFormik } from 'formik';

const CreateForm = () => {
    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
            userRole: ''
        },
        onSubmit: values => {
            alert(JSON.stringify(values,null,2))
        },
        validate:values=>{
            const errors={}
            if(!values.email){
                errors.email="Email required"
            }
            if(!values.password){
                errors.password="Password required"
            }
            else if(!/^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[#!@^%?]).*$/.test(values.password)){
                errors.password="Password should contain atleast 1 alpha num and special"

            }
            if(!values.userRole){
                errors.userRole="UserRole required"
            }
            return errors;
        },

    })
    return (
        <div>
            <form onSubmit={formik.handleSubmit}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        type="text"
                        name="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        id="email" />{formik.errors.email && <span>{formik.errors.email}</span>}
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        type="text"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        name="password"
                        id="password" />{formik.errors.password && <span>{formik.errors.password}</span>}
                </div>
                <div>
                    <label htmlFor="userRole">UserRole</label>
                    <select name='userRole' onChange={formik.handleChange}>
                    <option value=''>Select any</option>
                    <option value='Admin'>Admin</option>
                    <option value='User'>User</option>
                </select>{formik.errors.userRole && <span>{formik.errors.userRole}</span>}
                </div>
                <button type='submit'>Submit</button>
            </form>

        </div>
    )
}

export default CreateForm