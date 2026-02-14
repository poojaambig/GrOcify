import React from 'react'
import Grocery from '../../assets/grocery.png'
import Button from '../Button/Button'

const Hero = () => {
  return (
    <section>
        <div className='min-h-screen flex max-w-[1400px] mx-auto px-10 flex md:flex-row flex-col item-center md:pt-25 pt-35'>
            {/* Hero content */}
            <div className='flex-1'>
              <span className='bg-green-100 text-green-500 text-lg px-5 py-5 rounded-full'>Export Best Quality....</span>
              <h1 className='md:text-7xl/20 text-5xl/14 font-bold mt-4'>
                Tasty Organic <pre/><span className='text-green-500'> Fruits</span> & <span className='text-green-500'>Veggies </span><pre/>In Your City
              </h1>
              <p className='text-zinc-600 text-lg text-green-600 max-w-[530px] mt-5 mb-10'>
                Bred for a high content of beneficial substances.Our product are <pre/>all fresh and healthy.
              </p>
              <Button content="Shop Now"/>

            </div>
            {/* Hero Image */}
            <div className=' flex-1 float-right'>
              <img src={Grocery} alt="Hero Image" />
                
            </div>

        </div>
           
    </section>
   

      
   
  )
}

export default Hero
