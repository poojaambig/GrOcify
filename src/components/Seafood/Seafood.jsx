import React from 'react'
import Banner from '../Banner/Banner'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgSeafood from '../../assets/bgseafood.png'

const Seafood = () => {
  return (
    <div>
      <CategoryPage title ='Meat & Seafod' bgImage={BgSeafood} categories={['Meat','SeaFood']}/>
    </div>
  )
}

export default Seafood
