import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import Breadcrum from '../../../Components/Breadcrum'
import AdminSidebar from '../../../Components/Admin/AdminSidebar'


export default function AdminMaincategoryPage() {
    let [data, setData] = useState([])
    let [MaincategoryStateData, setMaincategoryStateData] = useState([])

    useEffect(() => {
        (async () => {
            let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/maincategory`, {
                method: "GET",
                headers: {
                    "content-type": "application/json"
                },
            })
            response = await response.json()
            setData(response)
            setMaincategoryStateData(response)
        })()
    }, [])

    return (
        <>
            <Breadcrum title="Admin" />
            <div className="container-fluid my-3">
                <div className="row">
                    <div className='col-12 col-md-3 col-lg-2'>
                        <AdminSidebar />
                    </div>
                    <div className="col-12 col-md-9 col-lg-10">
                        <h5 className='bg-primary text-light text-center p-2'>Main Category <Link to="/admin/maincategory/create"><i className='bi bi-plus-circle text-light float-end'></i> </Link></h5>
                        <div className="table-reponsive">
                            <table className='table table-bordered table-striped'>
                                <thead>
                                    <tr>
                                        <th>Id</th>
                                        <th>Name</th>
                                        <th>Image</th>
                                        <th>Status</th>
                                        <th></th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map(item => {
                                        console.log(item.image)

                                        return <tr key={item.id}>
                                            <td>{item.id}</td>
                                            <td>{item.name}</td>
                                            <td>
                                                <a href={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.image}`} target='_blank' rel='noreferrer'>
                                                    <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.image}`} alt={item.name} className="img-fluid" style={{ maxWidth: '100px', maxHeight: '100px' }} />
                                                </a>
                                            </td>
                                            <td>{item.status ? "Active" : "Inactive"}</td>
                                            <td></td>
                                            <td></td>
                                        </tr>
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
