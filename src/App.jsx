import React,{useState} from "react";
import "./App.css";
import BlogForm from "./blogForm";
import BlogItem from "./BlogItem";
const App = () => {
  const [blogs, setBlogs] = useState([])
  const blogsDataHandler=(blogdata)=>{
        setBlogs([blogdata,...blogs])
  }
  const handleDelete=(idToDelete)=>{
        const updatedBlogs = blogs.filter((ele)=> idToDelete!== ele.id)
        setBlogs(updatedBlogs)
  }
  return (
    <div>
      <h1>Your Blogs</h1>
      <h2>Total Blogs:</h2>
      <BlogForm onAddBlogsDataHandler={blogsDataHandler}/>
      <BlogItem blog={blogs} onDelete={handleDelete}/>
    </div>
  );
};
export default App;
