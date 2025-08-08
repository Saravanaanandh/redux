import React from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import {  selectPostById } from './postsSlice'
import ReactionButtons from './ReactionButtons'
import Timestamp from './Timestamp'
import Author from '../users/Author'

const SinglePost = () => {
    const {postId} = useParams()
    const post = useSelector(state => selectPostById(state, Number(postId)))  
    if(!post){
        return (
            <section>
                <h2>Page not found</h2>
            </section>
        )
    }
  return (
    <div>
        <div>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
          <p><Link to={`/edit/${post.id}`}>Edit post</Link></p>
          <Author userId={post.userId}/>
          <Timestamp date={post.date}/>
          <ReactionButtons post={post}/>
      </div>
    </div>
  )
}

export default SinglePost