import React,{useState, useContext} from "react";
import "./App.css";
import BlogForm from "./blogForm";
import BlogItem from "./BlogItem";
import BlogContext from "./store/BlogContext";
const App = () => {
  const [blogs, setBlogs] = useState([])
  const [showForm, setShowForm] = useState(false)
  const {editBlogData, setEditBlog} = useContext(BlogContext)
  const showFormHandler=()=>{
        setShowForm(!showForm)
        if(showForm){
          setEditBlog(null)
        }
  }
  return (
    <div>
      <h1>Blog Websites</h1>
      <button onClick={showFormHandler}>Add new blog</button>
      {showForm && <BlogForm onShowForm={showFormHandler} editBlogData={editBlogData} />}
      <BlogItem onShowForm={showFormHandler} />
    </div>
  );
};
export default App;
