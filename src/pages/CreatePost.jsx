import { nanoid } from 'nanoid'
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { contextPosts } from '../context/Wrapper'

const CreatePost = () => {

    const {posts, setPosts} = useContext(contextPosts)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm()

    const submitHandler = (newPost) => {
        newPost.userId = nanoid()
        newPost.id = nanoid()
        
        setPosts([...posts, newPost])
        reset()
    }

    return (
        <>
        <h1 className='text-3xl font-bold'>Create Posts</h1>
        <form onSubmit={handleSubmit(submitHandler)} className=' flex flex-col gap-5'>
            <input 
            {...register('title', { required: true })}
            type='text' 
            placeholder='Enter Title' 
            className='px-5 py-3 block w-[300px] border-2 rounded-[5px]'    
            />
            {errors.title && <span className='text-red-500'>This field is required</span>}
            <input
            {...register('body', { required: true })} 
            type='text' 
            placeholder='Enter body' 
            className='px-5 py-3 block w-[300px] border-2 rounded-[5px]'    
            />
            {errors.body && <span className='text-red-500'>This field is required</span>}
            <button className='px-5 py-3 bg-blue-500 text-white rounded-2xl'>Create Post</button>
        </form>
        </>
    )
}

export default CreatePost
