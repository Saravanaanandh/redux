import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { useState } from 'react'
import { addNewPost } from './postsSlice'
import { selectAllUsers } from '../users/usersSlice' 
import { useNavigate } from 'react-router-dom'
const AddPost = () => {

    const dispatch = useDispatch()
    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')
    const [userId, setUserId] = useState('')
    const [isSendRequest, setIsSendRequest] = useState('idle')

    const canSave = [title, body, userId].every(Boolean) && isSendRequest === 'idle'
    const onTitleChange = e => setTitle(e.target.value)
    const onContentChange = e => setBody(e.target.value)
    const users = useSelector(selectAllUsers) 
    const onChangeUser = e => setUserId(e.target.value)
    const navigate = useNavigate()
    const selectUser = users.map(user =>{
        return (
            <option key={user.id} value={user.id}>{user.name}</option>
        )
    })
    const onSavePost = ()=>{
        try{
            setIsSendRequest('pending')
            if(canSave){
                dispatch(addNewPost({title, body, userId})).unwrap()
                setTitle('')
                setBody('') 
                setUserId('')
                navigate('/')
            }
        }catch(err){
            console.log("error",err)
        }finally{
            setIsSendRequest('idle')
        }
    }

  return (
    <div>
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
                onChange={onContentChange}
            />
            <button
                type='button'
                onClick={onSavePost}
                disabled={!canSave}
            >
                Save Post
            </button>
        </form>
    </div>
  )
}

export default AddPost