import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { getCount, increment } from '../features/posts/postsSlice'

const Header = () => {
  const count = useSelector(getCount)
  const dispatch = useDispatch()
  return (
    <div>
        <h1>Redux Blog</h1>
        <nav>
            <ul>
                <li><Link to={'/'}>Home</Link></li>
                <li><Link to={'/post'}>Addpost</Link></li>
                <li><Link to={'/users'}>users</Link></li>
            </ul>
        </nav>
        <button onClick={()=>dispatch(increment())}>{count}</button>
    </div>
  )
}

export default Header