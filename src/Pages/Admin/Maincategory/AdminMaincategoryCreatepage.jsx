import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import Breadcrum from '../../../Components/Breadcrum'
import AdminSidebar from '../../../Components/Admin/AdminSidebar'
import TextValidators from '../../../FormValidators/TextValidators'
import ImageValidators from '../../../FormValidators/ImageValidators'

export default function AdminMaincategoryCreatePage() {
    let [data, setData] = useState({
        name: "",
        image: "",
        status: true
    })
    let [errorMessage, setErrorMessage] = useState({
        name: "Name is required",
        image: "Image is required",
    })
    let [show, setShow] = useState(false)
    let navigate = useNavigate()

    function getInputData(e) {
        let name = e.target.name
        let value = name === "image" ? "maincategory/" +e.target.files[0].name : e.target.value
        // let value = name === "image" ? e.target.files[0].name : e.target.value

        setData({ ...data, [name]: name === "status" ? value === "true " : value })
        setErrorMessage({ ...errorMessage, [name]: name === "image" ? ImageValidators(e) : TextValidators(e) })
    }

    async function postData(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find(x => x !== "")
        if (error)
            setShow(true)
        else {
            let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/maincategory`, {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({ ...data })
            })
            response = await response.json()
            navigate("/admin/maincategory")

        }
    }
    return (
        <>
            <Breadcrum title="Admin" />
            <div className="container-fluid my-3">
                <div className="row">
                    <div className='col-12 col-md-3 col-lg-2'>
                        <AdminSidebar />
                    </div>
                    <div className="col-12 col-md-9 col-lg-10">
                        <h5 className='bg-primary text-light text-center p-2'>Create Main Category <Link to="/admin/maincategory"><i className='bi bi-arrow-left text-light float-end'></i> </Link></h5>
                        <form onSubmit={postData} className='p-1 border-rounded'>
                            <div className="row">
                                <div className="col-12 mb-3">
                                    <label htmlFor="name" className='form-label'>Name*</label>
                                    <input type="text" name='name' value={data.name} onChange={getInputData} className={`form-control ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} placeholder='Enter Name' ></input>
                                    {show && errorMessage.name ? <p className="text-danger text-capitalize">{errorMessage.name} </p> : null}
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="image" className='form-label'>Image*</label>
                                    <input type="file" name='image' onChange={getInputData} className={`form-control ${show && errorMessage.image ? 'border-danger' : 'border-primary'}`} ></input>
                                    {show && errorMessage.image ? <p className="text-danger text-capitalize">{errorMessage.image} </p> : null}
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label >Status*</label>
                                    <select name='status' value={data.status.toString()} onChange={getInputData} className='form-select'>
                                        <option value='true'>Active</option>
                                        <option value='false'>Inactive</option>
                                    </select>
                                </div>

                                <div className="col-12 mb-3">
                                    <button type='submit' className='btn btn-primary w-100'>Submit</button>
                                </div>

                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
