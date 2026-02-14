import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgDairy from '../../assets/bgdairy.png'

const Dairy = () => {
  return (
    <div>
        <CategoryPage title ='Dairy & Eggs' bgImage={BgDairy} categories={['Dairy']}/>
      
    </div>
  )
}

export default Dairy
