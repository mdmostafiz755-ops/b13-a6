import React from 'react'
import { FiShoppingCart } from 'react-icons/fi'

const Navigation = () => {
    return (
        <div>
            <div className='flex justify-between bg-white shadow-sm items-center h-[120px] px-10'>
                
                <div>
                    <h3 className='text-[#4F39F6] font-bold text-4xl'>
                        DigiTools
                    </h3>
                </div>

                <div className='font-semibold flex gap-5'>
                    <div>Products</div>
                    <div>Features</div>
                    <div>Pricing</div>
                    <div>Testimonials</div>
                    <div>FAQ</div>
                </div>

                <div className='font-semibold flex gap-5 items-center'>

                    <div className="dropdown dropdown-end">
                        
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                            <div className="indicator">
                                <FiShoppingCart className="text-2xl" />
                                <span className="badge badge-sm indicator-item">8</span>
                            </div>
                        </div>

                        <div
                            tabIndex={0}
                            className="card card-compact dropdown-content bg-base-100 z-10 mt-3 w-52 shadow"
                        >
                            <div className="card-body">
                                <span className="text-lg font-bold">8 Items</span>
                                <span className="text-info">Subtotal: $999</span>

                                <div className="card-actions">
                                    <button className="btn btn-primary btn-block">
                                        View cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button className='hover:opacity-70'>
                        Login
                    </button>

                    <button className='btn bg-gradient-to-r from-[#4F39F6] to-[#9514FA] rounded-full h-10 text-white px-6'>
                        Get Started
                    </button>

                </div>
            </div>
        </div>
    )
}

export default Navigation