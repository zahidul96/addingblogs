import React,{useContext} from "react";
import "./BlogItem.css";
import BlogContext from "./store/BlogContext";
const BlogItem = (props) => {
  const blogContext = useContext(BlogContext);
  const editBlogHandler=(id)=>{
    blogContext.editBlog(id)
    props.onShowForm()
  }
  return (
    <div className="item">
      {blogContext.blogs.map((element) => (
        <div>
          <h3>{element.title}</h3>
          <img
            src={element.imageUrl}
            style={{ width: "280px", height: "auto" }}
          ></img>
          <p>{element.description}</p>
          <button type="button" onClick={() => editBlogHandler(element.id)}>
            Edit Blog
          </button>
          <button type="button" onClick={()=>blogContext.deleteBlog(element.id)}>
            Delete Blog
          </button>
        </div>
      ))}
    </div>
  );
};
export default BlogItem;
