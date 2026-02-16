import React,{useState} from "react";
import "./BlogForm.css"
const BlogForm=(props)=>{
    const [enteredimage, setImage] = useState("")
    const imageChangeHandler=(event)=>{
          setImage(event.target.value)
    }
    const [enteredTitle, setTitle] = useState("")
    const titleChangeHandler=(event)=>{
          setTitle(event.target.value)
    }
    const [enteredDescription, setDescription] = useState("")
    const descriptionChangeHandler=(event)=>{
          setDescription(event.target.value)
    }
    const blogSubmitHandler=(event)=>{
         event.preventDefault()
         const userBlogs={
            imageUrl:enteredimage,
            title:enteredTitle,
            description:enteredDescription,
            id:Math.random().toString()
         }
         setImage("")
         setTitle("")
         setDescription("")
         props.onAddBlogsDataHandler(userBlogs)
    }
    return(
        <div className="container">
            <form className="form-container" onSubmit={blogSubmitHandler}>
                <label htmlFor="imageUrl">Image Url:</label>
                <input type="text" id="imageUrl" value={enteredimage} onChange={imageChangeHandler}/>
                <label htmlFor="title">Title:</label>
                <input type="text" id="title" value={enteredTitle} onChange={titleChangeHandler}/>
                <label htmlFor="description">Blog Description:</label>
                <input type="text" id="description" value={enteredDescription} onChange={descriptionChangeHandler}/>
                <button type="submit">POST BLOG</button>
                <hr />
            </form>
        </div>
    )
}
export default BlogForm;