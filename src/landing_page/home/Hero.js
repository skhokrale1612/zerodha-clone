import React from 'react';

function Hero() {
    return ( 
        <div className='container p-5'>
            <div className='row text-center'>
                <img src='media/images/images/homeHero.png' alt='Hero Image' className='mb-5'/>
                <h1 mt-5>Invest in Everything</h1>
                <p>Online Paltform to invest in stocks, derivatives, mututal funds and more</p>
                <button className='p-2 btn btn-primary fs-5' style={{width : "20%", margin: "0 auto"}}>Signup Now</button>
            </div>
        </div>
     );
}

export default Hero;