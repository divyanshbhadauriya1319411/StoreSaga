import React from 'react'
import Breadcrum from '../../Components/Breadcrum'
import AdminSidebar from '../../Components/Admin/AdminSidebar'
import Profile from '../../Components/User/Profile'

export default function AdminHomePage() {
    return (
        <>
            <Breadcrum title="Admin" />
            <div className="container-fluid py-3">
                <div className="row">
                    <div className='col-12 col-md-3 col-lg-2 mb-3'>
                        <AdminSidebar />
                    </div>
                    <div className="col-12 col-md-9 col-lg-10">
                        <h5 className='bg-primary text-light text-center p-2'>Admin</h5>
                        <Profile/>
                    </div>
                </div>
            </div>
        </>  
    )
}
