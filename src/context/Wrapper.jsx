import React, { createContext, useState } from 'react'

export const contextPosts = createContext(null)

const Wrapper = (props) => {



    const [posts, setPosts] = useState([
        {
            "userId": 1,
            "id": 1,
            "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
            "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
        },
    ])

    return (
        <contextPosts.Provider value={{ posts, setPosts }}>
            {props.children}
        </contextPosts.Provider>
    )
}

export default Wrapper