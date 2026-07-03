import React, {useState ,useEffect} from "react";
import BlogContext from "./BlogContext";
const BlogContextProvider = (props)=>{
    const [blogs, setBlogs] = useState([]);
    const [editBlog, setEditBlog] = useState(null);
    const addBlogHandler = (blog) =>{
        setBlogs((prevBlogs)=>{
            const existingBlogIndex = prevBlogs.findIndex((ele)=> ele.id === blog.id)
            if(existingBlogIndex){
                const updatedBlogs = [...prevBlogs]
                updatedBlogs[existingBlogIndex] = blog
                return updatedBlogs
            }
            else{
                return [...prevBlogs, blog]
            }
        }   
    )}
    useEffect(() => {
    const dataRetrieveHandler = async () => {
      try {
        const response = await fetch(
          'https://crudcrud.com/api/4925e907bbd944818d853af9a08ba7d2/blogs',
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
          },
        );
        if (!response.ok) {
          throw new Error("failed to store item in crud");
        }
        const data = await response.json();
        setBlogs(data)
      } catch (err) {
      console.error(err)
        console.log(err.message)
      }
    };
    dataRetrieveHandler()
    
  }, []);
    const deleteBlogHandler = (idToDelete) =>{
        const updatedBlogs = blogs.filter((ele)=> idToDelete!== ele.id)
        setBlogs(updatedBlogs)
    }
    const editBlogHandler = (idToEdit) =>{
        const blogToEdit = blogs.find((ele)=> ele.id === idToEdit)
        setEditBlog(blogToEdit)
    }
    const contextValue = {
        blogs: blogs,
        addBlog: addBlogHandler,
        deleteBlog: deleteBlogHandler,
        editBlog: editBlogHandler,
        editBlogData: editBlog,
        setEditBlog: setEditBlog
    }
    return (
        <BlogContext.Provider value={contextValue}>
            {props.children}
        </BlogContext.Provider>
    )
}
export default BlogContextProvider;