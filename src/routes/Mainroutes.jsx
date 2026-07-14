import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import CreatePost from '../pages/CreatePost'

const Mainroutes = () => {

    return (
        <div className='px-20 py-5'>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/create-post' element={<CreatePost />} />
            </Routes>
        </div>
    )
}

export default Mainroutes