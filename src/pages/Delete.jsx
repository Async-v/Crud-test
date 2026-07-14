import React from 'react'

const Delete = (props) => {

    const {posts, setPosts} = props

    const deleteHandler = (id) => {
        const filterData = posts.filter(post => post.id != id)

        setPosts(filterData)
    }
    return (
        <>
            <button onClick={deleteHandler} className='px-5 py-3 bg-red-500 text-white rounded-2xl'>Delete Post</button>
        </>
    )
}

export default Delete