import { useContext, useEffect, useState } from "react";

import "./App.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Post from "./Pages/Post";
import { Route, Routes, useNavigate } from "react-router";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import axios from "axios";
import InsightPulse from "./Pages/InsightPulse";
import Account from "./Pages/Account";
import { AuthContext } from "./Provider/AuthProvider";
import { deletePost } from "../Axios Api/axios";
function App() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  let getPosts = async () => {
    const data = await axios.get("http://localhost:3000/posts");
    setPosts(data.data);
  };
  let getUsers = async () => {
    const data = await axios.get("http://localhost:3000/users");
    setUsers(data.data);
  };
  let getUsersProfiles = async () => {
    const data = await axios.get("http://localhost:3000/profiles");
    setProfiles(data.data);
  };
  const handleEdit = (postId) => {
    navigate("/post", { state: { id: postId } });
  };
  const handleDelete = async (postId) => {
    const res = await deletePost({ id: postId });
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };
  useEffect(() => {
    getPosts();
    getUsers();
    getUsersProfiles();
  }, []);

  return (
    <>
      <Navbar handleLogout={handleLogout} />
      <Routes>
        <Route path='/' element={<InsightPulse />}></Route>
        <Route
          path='/account'
          element={
            <Account
              posts={posts}
              profiles={profiles}
              handleDelete={handleDelete}
              handleEdit={handleEdit}
            />
          }></Route>
        <Route
          path='/home'
          element={
            <Home
              posts={posts}
              handleDelete={handleDelete}
              handleEdit={handleEdit}
            />
          }></Route>
        <Route
          path='/post'
          element={<Post profiles={profiles} posts={posts} />}></Route>
        <Route path='/register' element={<Register />}></Route>
        <Route path='/login' element={<Login />}></Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
