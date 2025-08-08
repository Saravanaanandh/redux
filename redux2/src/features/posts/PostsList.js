import React  from 'react'
import {  useSelector} from 'react-redux'
import { getError, getStatus, selectAllPosts, selectPostIds } from './postsSlice'
import PostsExcerpts from './PostsExcerpts'

const PostsList = () => {
 
    const postStatus = useSelector(getStatus)
    const error = useSelector(getError)

    let content;
    const postIds = useSelector(selectPostIds)  

    if(postStatus === "loading"){ 
        content = <p>Loading...</p> 
    }else if(postStatus === "succeed"){ 
        content = postIds.map(postId => {
            return(
                <PostsExcerpts key={postId} postId={postId}/>
            )
        })
    }else if(postStatus === "failure"){
        content = <p>{error}</p>
    } 
  return (
    <div>
        <h1>Posts</h1>
        {content}
    </div>
  )
}

export default PostsList