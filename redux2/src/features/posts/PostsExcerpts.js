import React from 'react'

import Author from '../users/Author'
import Timestamp from './Timestamp'
import ReactionButtons from './ReactionButtons'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectPostById } from './postsSlice'

const PostsExcerpts = ({postId}) => {
  const post = useSelector(state => selectPostById(state, postId))
  return (
    <div>
      <Link to={`/${postId}`}>
        <h2>{post.title}</h2>
        <p>{post.body.substring(0,100)}</p>
        <p>view post</p>
        <Author userId={Number(post.userId)}/>
        <Timestamp date={post.date}/>
      </Link>
      <ReactionButtons post={post}/>
    </div>
  )
}

export default PostsExcerpts