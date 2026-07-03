import React from "react";
const BlogContext = React.createContext({
    blogs:[],
    addBlog:()=>{},
    deleteBlog:()=>{},
    editBlog:()=>{}
})
export default BlogContext;