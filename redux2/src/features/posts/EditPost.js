import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { selectPostById,editPost,deletePost } from './postsSlice'
import { selectAllUsers } from '../users/usersSlice'

const EditPost = () => {

    const {id:postId} = useParams()
    const users = useSelector(selectAllUsers) 
    const post = useSelector(state => selectPostById(state, Number(postId)))
    const [title, setTitle] = useState(post?.title)
    const [body, setBody] = useState(post?.body)
    const [userId, setUserId] = useState(post?.userId)
    const [isUpdatePost, setIsUpdatePost] = useState('idle')
    const onTitleChange = (e)=> setTitle(e.target.value)
    const onBodyChange = (e)=> setBody(e.target.value) 
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const canSave = [title, body, userId].every(Boolean) && (isUpdatePost === 'idle')

    if(!post){
        return(
            <section>
                <h2>page not found</h2>
            </section>
        )
    }

    const onUpdatePost = ()=>{
        if(canSave){
            setIsUpdatePost('pending')
            dispatch(editPost({id:postId, title, body, userId,date: new Date().toISOString(),reactions:post.reactions})).unwrap() 
            setIsUpdatePost('idle')
            navigate(`/${postId}`)
        }
    }
    const onDeletePost = ()=>{
        dispatch(deletePost({id:postId})).unwrap()
        navigate('/')
    }
    const onChangeUser = e => setUserId(e.target.value)
    
    const selectUser = users.map(user =>{
        return (
            <option key={user.id} value={user.id}>{user.name}</option>
        )
    })
  return (
    <div>
        <h1>Edit Post</h1>
        <form>
            <label htmlFor="">select Author:</label>
            <select value={userId} onChange={onChangeUser}>
                <option value=""></option>
                {selectUser}
            </select>
            <label htmlFor="">Title:</label>
            <input 
                type="text"
                value={title} 
                onChange={onTitleChange}
            />
            <label htmlFor="">Description:</label>
            <input 
                type="text"
                value={body} 
                onChange={onBodyChange}
            />
            <button
                type='button'
                onClick={onUpdatePost}
                disabled={!canSave}
            >
                Save Post
            </button>
            <button onClick={onDeletePost}>
                delete post
            </button>
        </form>
    </div>
  )
}

export default EditPost