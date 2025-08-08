import {createSlice, createAsyncThunk, createEntityAdapter} from '@reduxjs/toolkit' 
import {sub} from 'date-fns'
import axios from 'axios'
const posts = createEntityAdapter({
    sortComparer:(a,b)=> b.date.localeCompare(a.date)
})
const initialState = posts.getInitialState({ 
    count:0,
    status:'idle',
    error:null 
})

const POST_URL = "https://jsonplaceholder.typicode.com/posts"

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async()=>{
    const response = await axios.get(POST_URL)
    return response.data
})

export const addNewPost = createAsyncThunk('users/addPosts',async(post)=>{
    const response = await axios.post(POST_URL, post)
    return response.data
})

export const editPost = createAsyncThunk('posts/editPost',async(initialPost)=>{
    try{
        const {id} = initialPost
        const response = await axios.put(`${POST_URL}/${id}`,initialPost) 
        return response.data 
    }catch(err){
        return initialPost
    }
})
export const deletePost = createAsyncThunk('posts/deletePost',async(initialPost)=>{
    const {id} = initialPost
    const response = await axios.delete(`${POST_URL}/${id}`) 
    return response.data
})
const postsSlice = createSlice({
    name:"posts",
    initialState,
    reducers:{ 
        addReaction(state, action){
            const {postId, name} = action.payload
            const existingPost = state.entities[postId]
            existingPost.reactions[name]++
        },
        increment(state,action){
            state.count++
        }
    },
    extraReducers(builder){
        builder
            .addCase(fetchPosts.pending,(state, action)=>{
                state.status  = "loading"
            })
            .addCase(fetchPosts.fulfilled,(state, action)=>{
                state.status = "succeed"
                let min = 1
                const loadedPosts = action.payload.map(post =>{
                    post.date = sub(new Date(),{minutes:min++}).toISOString()
                    post.reactions = {
                        heart:0,
                        smile:0,
                        fire:0,
                        thumpsup:0,
                    }
                    return post
                })
                posts.upsertMany(state, loadedPosts)
            })
            .addCase(fetchPosts.rejected, (state, action)=>{
                state.status = "failure"
                state.error = action.error.message
            })
            .addCase(addNewPost.fulfilled,(state, action)=>{   
                const sortedPosts = state.posts.sort((a,b)=> {
                    if (a.id > b.id) return 1
                    if (a.id < b.id) return -1
                    return 0
                })
                action.payload.id = sortedPosts[sortedPosts.length - 1].id + 1 
                action.payload.userId = Number(action.payload.userId)
                action.payload.date = new Date().toISOString()
                action.payload.reactions = {
                    heart:0,
                    smile:0,
                    fire:0,
                    thumpsup:0,
                }  
                state.posts.push(action.payload)
                posts.addOne(state, action.payload)
            })
            .addCase(editPost.fulfilled, (state, action)=>{  
                posts.upsertOne(state, action.payload)
            })
            .addCase(deletePost.fulfilled, (state, action)=>{ 
                const {id} = action.payload 
                posts.removeOne(state, id) 
            })
    }
})
export const {
    selectAll: selectAllPosts,
    selectById:selectPostById,
    selectIds:selectPostIds 
} = posts.getSelectors(state => state.posts) 

export const getCount = state => state.posts.count
export const getStatus = state => state.posts.status
export const getError = state => state.posts.error

export const {addReaction,increment} = postsSlice.actions;
export default postsSlice.reducer;