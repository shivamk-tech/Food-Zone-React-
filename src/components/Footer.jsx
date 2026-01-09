import React from 'react'

const Footer = () => {
    return (
        <div className='h-50 text-white p-10'>
            <div className='flex'>
                <h1
                    className='text-white text-4xl'>F<span className='text-yellow-400'>oo</span>dy Z<span className='text-yellow-400'>o</span>ne
                </h1>

                <div>
                    <div>
                        <h1>
                            Products
                        </h1>
                        <ul>
                            <li>What's New?</li>
                            <li>Delivery Locations</li>
                            <li>Meal Categories</li>
                            <li>Gift Cards</li>
                        </ul>
                    </div>
                    <div>
                        <h1>
                            Support
                        </h1>
                        <ul>
                            <li>Help Centre</li>
                            <li>Delivery FAQs</li>
                            <li>Contact Us</li>
                            <li>Refund Policy</li>
                        </ul>
                    </div>
                    <div>
                        <h1>
                            Legal
                        </h1>
                        <ul>
                            <li>Terms of Services</li>
                            <li>Privacy Policy</li>
                            <li>Cookie Policy</li>
                            <li>Delivery Agreement</li>
                        </ul>
                    </div>
                </div>


            </div>
        </div>
    )
}

export default Footer
