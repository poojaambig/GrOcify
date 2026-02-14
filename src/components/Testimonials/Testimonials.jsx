import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Heading from '../Heading/Heading'
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import Customer1 from '../../assets/customer1.png'
import Customer2 from '../../assets/customer2.png'
import Customer3 from '../../assets/customer3.png'
import Customer4 from '../../assets/customer4.png'
import Customer5 from '../../assets/customer5.png'
import 'swiper/css';
import 'swiper/css/navigation';
import { FaStar } from "react-icons/fa6";



const Testimonials = () => {

    return (
        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20 '>
                <Heading highlights='Customers' heading='Saying' />


                <div className=' flex justify-end mt-5 py-5 gap-x-3'>
                    <button className='custom-prev text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-100 hover:bg-gradient-to-b hover:from-green-400 hover:to-green-500 text-white cursor-pointer'>
                        <IoIosArrowBack />
                    </button>
                    <button className='custom-next text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-100 hover:bg-gradient-to-b hover:from-green-400 hover:to-green-500 text-white cursor-pointer'>
                        <IoIosArrowForward />
                    </button>
                </div>
                <Swiper 
                navigation={{
                    nextEl:".custom-next",
                    prevEl:".custom-prev"
                }}
                loop={true}
                breakpoints={{
                    640:{slidesPerView:1, spaceBetween:20},
                    768:{slidesPerView:2, spaceBetween:20},
                    1024:{slidesPerView:3,spaceBetween:20},
                }} 
                modules={[Navigation]} className="mySwiper">
                    {
                        review.map(item=>{
                            return(
                                <SwiperSlide className='bg-zinc-100 rounded-xl p-8'>
                    <div className='flex gap-5 items-center'>
                        <div className='w-16 h-16 rounded-full bg-blue-500 outline-2 outline-green-500 outline-offset-4 overflow-hidden'>
                            <img src={item.image} className='w-full h-full'/>
                        </div>
                        <div>
                            <h5 className='text-xl font-bold'>{item.name}</h5>
                            <p className='text-zinc-600'>{item.proffession}</p>
                            <span className='flex text-yellow-400 mt-3 text-xl gap-1'>
                                {Array.from({length: item.rating}, (_, index)=>(
                                    <FaStar />
                                ))}
                            </span>
                        </div>
                        
                    </div>
                    <div className='mt-10 min-h-[15vh]'>
                        <p className='text-zinc-600 '>{item.para}</p>
                    </div> 


                </SwiperSlide>
                            )
                        })
                    }
                   
                </Swiper>

                

            </div>
        </section>
    )
}

export default Testimonials

const review = [
    {
        id: 1,
        name: 'Emily Jhonson',
        profession: 'Youtuber',
        rating: 3,
        para: "The grocery website is very easy to use and well organized. Products are fresh, prices are reasonable, and delivery is on time. Overall, a good experience.",
        image: Customer1

    },
    {
        id: 2,
        name: 'David Smith',
        profession: 'Model',
        rating: 5,
        para: "This grocery website provides a smooth and user-friendly shopping experience. Navigation is simple, product details are clear, and the design is responsive.",
        image: Customer2

    },
    {
        id: 3,
        name: 'Alya Zahra',
        profession: 'Chefr',
        rating: 4,
        para: "I had a great experience using this grocery website. The UI is clean, product categories are clear, and checkout is smooth. Quality of fruits and vegetables was good, and delivery was quick.",
        image: Customer3

    },
    {
        id: 4,
        name: 'Carlos Mendes',
        profession: 'Dancer',
        rating: 3,
        para: "The website has a good design and is easy to navigate. Most products were fresh and well packed. Delivery was on time, though more payment options would make it even better.",
        image: Customer4

    },
    {
        id: 5,
        name: 'Amith Mishra',
        profession: 'Fitness Trainer',
        rating: 5,
        para: "The grocery website offers a smooth shopping experience with a simple layout and fast loading pages. Product availability is good, prices are affordable, and delivery is reliable. ",
        image: Customer5

    },

]
