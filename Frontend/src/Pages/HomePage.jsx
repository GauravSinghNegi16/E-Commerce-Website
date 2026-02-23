import React from 'react'
import Slider from '../Components/Slider'
import BestSellingProducts from '../Components/BestSellingProducts'
import Mouse from '../Components/Mouse'
import KeyboardProducts from '../Components/KeyboardProducts'
import OtherProducts from '../Components/OtherProducts'

const Home = () => {
    return (
        <div>
            <Slider />
            <BestSellingProducts />
            <Mouse />
            <KeyboardProducts />
            <OtherProducts />
        </div>
    )
}

export default Home