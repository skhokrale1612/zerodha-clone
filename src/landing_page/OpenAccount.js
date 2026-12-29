import React from 'react';
function OpenAccount() {
    return (  
        <div className='container p-5'>
            <div className='row text-center'>
                <h1 mt-7 pb-6>Open a Zerodha account</h1>
                &nbsp;
                <p className='mt-7 text-muted'>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                &nbsp;
                <button className='p-2 btn btn-primary fs-5' style={{width : "15%", margin: "0 auto", backgroundColor:"#4287f5, border: 2px solid #000000;"}}>Signup up for free</button>
            </div>
        </div>
    );
}

export default OpenAccount;