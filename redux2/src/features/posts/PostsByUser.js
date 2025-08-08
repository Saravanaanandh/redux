import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { selectAllPosts } from './postsSlice' 

const PostsByUser = () => {

    const {userId} = useParams()
    const posts = useSelector(selectAllPosts)  
    const postsByuserId = posts.filter(post => post.userId === Number(userId))
    const renderPosts = postsByuserId.map(post => 
        <li key={post.id}><Link to={`/${post.id}`}>{post.title}</Link></li> 
    )
  return (
    <div>
        <ul>
            {renderPosts}
        </ul>
    </div>
  )
}

export default PostsByUser