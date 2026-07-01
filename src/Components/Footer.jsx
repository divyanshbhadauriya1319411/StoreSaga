import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
    const settingData = {
        siteName: import.meta.env.VITE_APP_SITE_NAME,
        address: import.meta.env.VITE_APP_ADDRESS,
        map1: import.meta.env.VITE_APP_MAP1,
        map2: import.meta.env.VITE_APP_MAP2,
        email: import.meta.env.VITE_APP_EMAIL,
        phone: import.meta.env.VITE_APP_PHONE,
        whatsapp: import.meta.env.VITE_APP_WHATSAPP,
        facebook: import.meta.env.VITE_APP_FACEBOOK,
        youtube: import.meta.env.VITE_APP_YOUTUBE,
        instagram: import.meta.env.VITE_APP_INSTAGRAM,
        twitter: import.meta.env.VITE_APP_TWITTER,
        linkedin: import.meta.env.VITE_APP_LINKEDIN
    }

    const whatsappNumber = (settingData.whatsapp || '').replace(/[^\d]/g, '')
    const mapsLink = settingData.map1 || `https://maps.google.com/?q=${encodeURIComponent(settingData.address || '')}`

    return (
        <>
            <div className="container-fluid footer py-5 wow fadeIn" data-wow-delay="0.2s">
                <div className="container py-5">
                    <div className="row g-4 rounded mb-5" style={{ background: "rgba(255, 255, 255, .03)" }}>
                        <div className="col-md-6 col-lg-6 col-xl-3">
                            <div className="rounded p-4">
                                <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center mb-4"
                                    style={{ width: "70px", height: "70px" }}>
                                    <i className="fas fa-map-marker-alt fa-2x text-light"></i>
                                </div>
                                <div>
                                    <h4 className="text-white">Address</h4>
                                    <a href={mapsLink} target='_blank' rel="noopener noreferrer" className="mb-2 text-light">{settingData.address}</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-6 col-xl-3">
                            <div className="rounded p-4">
                                <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center mb-4"
                                    style={{ width: "70px", height: "70px" }}>
                                    <i className="fas fa-envelope fa-2x text-light"></i>
                                </div>
                                <div>
                                    <h4 className="text-white">Mail Us</h4>
                                    <a href={`mailto:${settingData.email}`} className="mb-2 text-light">{settingData.email}</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-6 col-xl-3">
                            <div className="rounded p-4">
                                <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center mb-4"
                                    style={{ width: "70px", height: "70px" }}>
                                    <i className="fa fa-phone-alt fa-2x text-light"></i>
                                </div>
                                <div>
                                    <h4 className="text-white">Telephone</h4>
                                    <a href={`tel:${settingData.phone}`} className="mb-2 text-light">{settingData.phone}</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-6 col-xl-3">
                            <div className="rounded p-4">
                                <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center mb-4"
                                    style={{ width: "70px", height: "70px" }}>
                                    <i className="bi bi-whatsapp fs-3 text-light"></i>
                                </div>
                                <div>
                                    <h4 className="text-white">WhatsApp</h4>
                                    <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="mb-2 text-light">{settingData.whatsapp}</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row g-5">
                        <div className="col-md-6">
                            <div className="footer-item d-flex flex-column">
                                <h4 className="text-light mb-4">{settingData.siteName}</h4>

                                <p className="mb-3">At {settingData.siteName}, we deliver quality, style, and value—making online shopping simple, secure, and enjoyable for everyone</p>
                                <div className="position-relative flex justify-start rounded-pill ">
                                    <input className="form-control rounded-pill w-100  py-3 ps-4 pe-5" type="text"
                                        placeholder="Enter your email" />
                                    <button type="button"
                                        className="btn btn-primary rounded-pill position-absolute top-0 end-0 py-2 mt-2 me-2">SignUp</button>
                                </div>
                                <div className='pt-2'>
                                    <a href={settingData.facebook} target='_blank' rel="noopener noreferrer" className="me-3"><i className='fs-4 bi bi-facebook'></i></a>
                                    <a href={settingData.instagram} target='_blank' rel="noopener noreferrer" className="me-3"><i className='fs-4 bi bi-instagram'></i></a>
                                    <a href={settingData.twitter} target='_blank' rel="noopener noreferrer" className="me-3"><i className='fs-4 bi bi-twitter'></i></a>
                                    <a href={settingData.youtube} target='_blank' rel="noopener noreferrer" className="me-3"><i className='fs-4 bi bi-youtube'></i></a>
                                    <a href={settingData.linkedin} target='_blank' rel="noopener noreferrer" className="me-3"><i className='fs-4 bi bi-linkedin'></i></a>
                                </div>

                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 col-xl-3">
                            <div className="footer-item d-flex flex-column">
                                <h4 className="text-light mb-4">Quick Links</h4>
                                <Link to="/home" className=""><i className="fas fa-angle-right me-2"></i> Home</Link>
                                <Link to="/about" className=""><i className="fas fa-angle-right me-2"></i> About</Link>
                                <Link to="/shop" className=""><i className="fas fa-angle-right me-2"></i> Shop</Link>
                                <Link to="/testimonials" className=""><i className="fas fa-angle-right me-2"></i> Testimonials</Link>
                                <Link to="/contact" className=""><i className="fas fa-angle-right me-2"></i> Contact Us</Link>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 col-xl-3">
                            <div className="footer-item d-flex flex-column">
                                <h4 className="text-light mb-4">Other Links</h4>
                                <Link to="/features" className=""><i className="fas fa-angle-right me-2"></i> Features</Link>
                                <Link to="/faq" className=""><i className="fas fa-angle-right me-2"></i> FAQ</Link>
                                <Link to="/privacy-policy" className=""><i className="fas fa-angle-right me-2"></i> Privacy Policy</Link>
                                <Link to="/tc" className=""><i className="fas fa-angle-right me-2"></i> Terms & Conditions</Link>
                                <Link to="/returns-refunds" className=""><i className="fas fa-angle-right me-2"></i> Returns & Refunds</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div className="container-fluid copyright py-4">
                <div className="container">
                    <div className="row g-4 align-items-center">
                        <div className="col-md-6 text-center text-md-start mb-md-0">
                            <span className="text-white"><a href="#" className="border-bottom text-white"><i
                                className="fas fa-copyright text-light me-2"></i>{settingData.siteName}</a>, All rights
                                reserved.</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}