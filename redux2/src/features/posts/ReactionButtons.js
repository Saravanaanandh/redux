import React from 'react'
import { addReaction } from './postsSlice'
import { useDispatch } from 'react-redux'

const ReactionButtons = ({post}) => {

    const dispatch = useDispatch()
    const reactionEmojis = {
        heart:'❤️',
        smile:'😊',
        fire:'🔥',
        thumpsup:'👍',
    }

    const reactionButtons = Object.entries(reactionEmojis).map(([name, emoji])=>{
        return (
            <button
                key={name}
                type='button'
                onClick={()=>dispatch(addReaction({postId:post.id, name}))}
            >
                {emoji} {post.reactions[name]}
            </button>
        )
    })
  return (
    <div>
        {reactionButtons}
    </div>
  )
}

export default ReactionButtons