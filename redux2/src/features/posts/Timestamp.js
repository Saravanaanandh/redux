import React from 'react' 
import { formatDistanceToNow,parseISO } from 'date-fns'

const Timestamp = ({date}) => { 

    const timestamp = formatDistanceToNow(parseISO(date))
  return (
    <span><i>&nbsp;{timestamp} ago</i></span>
  )
}

export default Timestamp