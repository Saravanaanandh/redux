 import { Route, Routes } from 'react-router-dom';
import './App.css';
import AddPost from './features/posts/AddPost';
import PostsList from './features/posts/PostsList';
import Layout from './components/Layout';
import SinglePost from './features/posts/SinglePost';
import EditPost from './features/posts/EditPost';
import UsersList from './features/users/UsersList';
import PostsByUser from './features/posts/PostsByUser';

function App() {
  return (
    <div className="App">
      <Routes> 
        <Route path='/' element={<Layout/>}>
          <Route index element={<PostsList/>}/>
          <Route path='post' element={<AddPost/>}/>
          <Route path=':postId' element={<SinglePost/>}/>
          <Route path='edit/:id' element={<EditPost/>}/>
          <Route path='users'>
            <Route index element={<UsersList/>}/>
            <Route path=':userId' element={<PostsByUser/>}/>
          </Route>
        </Route>  
      </Routes>
    </div>
  );
}

export default App;
