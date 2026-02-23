import Lottie from 'lottie-react'
import React from 'react'
import LoadingAnimation from '../assets/Svg/green.json'

const Loading = () => {
    return (
        <div className='max-w-3xl mx-auto flex items-center justify-center'>
            <Lottie className='w-48' animationData={LoadingAnimation} loop={true} />
        </div>
    )
}

export default Loading