import React from 'react';

function Pricing() {
    return ( 
        <div className='container py-5 my-5'  >
            <div className='row align-items-center'>
                <div className='col-lg-5 p-5'>
                    <h1 className='mb-4'>Unbeatable pricing</h1>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href='#'>See pricing</a>
                </div>

                    <div className='col-lg-7 p-5' >
                        <div className='row align-items-center'>
                            <div className='col-4 d-flex align-items-center gap-2'>
                                <img src='media/images/images/zero-rupee.svg' alt='Zero' style={{
                                    width: "80px",
                                    height: "80px",
                                    flexShrink: 0,
                                    objectFit: "contain"
                                }}/>
                                <small> Free account opening</small>
                            </div>
                            <div className='col-4 d-flex align-items-center gap-2'>
                                <img src='media/images/images/zero-rupee.svg' alt='Zero'
                                style={{
                                        width: "80px",
                                        height: "80px",
                                        flexShrink: 0,
                                        objectFit: "contain"
                                    }}/>
                                <small> Free equity delivery and direct mutual funds</small>
                            </div>
                            <div className='col-4 d-flex align-items-center gap-2'>
                                <img src='media/images/images/twenty-rupee.svg' alt='Zero'
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    flexShrink: 0,
                                    objectFit: "contain"
                                }}/>
                                <small>Intraday and F&O </small>
                            </div>
                        </div>
                    </div>
                
            </div>
        </div>
     );
}

export default Pricing;