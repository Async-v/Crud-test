import React, { useContext } from 'react'
import { contextPosts } from '../context/Wrapper'
import { Link } from 'react-router-dom'
import Delete from './Delete'

const Home = () => {

    const {posts, setPosts} = useContext(contextPosts)

    const renderPosts = posts.map((post, idx )=> {
        return (<Link key={post.id}>
            <div className='p-5'>
                <h3><b>Title: </b> {post.title}</h3>
                <p><b>Body: </b> {post.body}</p>
                
            </div>
        </Link>)
    })

    return (
        <div>
        <h1 className='text-3xl font-bold'>Posts</h1>
        {posts.length > 0 ? renderPosts : <div className='font-semibold'>Loading...</div>}
        <Delete posts={posts} setPosts={setPosts}/>
        </div>
    )
}

export default Home