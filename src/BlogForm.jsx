import React, { useState, useContext, useEffect } from "react";
import "./BlogForm.css";
import Modal from "./modal/FormModal";
import BlogContext from "./store/BlogContext";
const BlogForm = (props) => {
  const [enteredimage, setImage] = useState("");
  const blogContext = useContext(BlogContext);
  const imageChangeHandler = (event) => {
    setImage(event.target.value);
  };
  const [enteredTitle, setTitle] = useState("");
  const titleChangeHandler = (event) => {
    setTitle(event.target.value);
  };
  const [enteredDescription, setDescription] = useState("");
  const descriptionChangeHandler = (event) => {
    setDescription(event.target.value);
  };
  useEffect(() => {
    if (props.editBlogData) {
      setImage(props.editBlogData.imageUrl);
      setTitle(props.editBlogData.title);
      setDescription(props.editBlogData.description);
    }
  }, [props.editBlogData]);
  const sendDataHandler = async () => {
    try {
      const response = await fetch(
        "https://crudcrud.com/api/4925e907bbd944818d853af9a08ba7d2/blogs",
        {
          method: "POST",
          body: JSON.stringify({
            imageUrl: enteredimage,
            title: enteredTitle,
            description: enteredDescription,
          }),
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      if (!response.ok) {
        throw new Error("Request failed");
      }
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.log(error.message);
    }
  };
  const blogSubmitHandler = async (event) => {
    event.preventDefault();
    const userBlogs = {
      imageUrl: enteredimage,
      title: enteredTitle,
      description: enteredDescription,
      id: props.editBlogData ? props.editBlogData.id : Math.random().toString(),
    };
    try {
      await sendDataHandler();
      blogContext.addBlog(userBlogs);
      props.onShowForm();
      setImage("");
      setTitle("");
      setDescription("");
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <Modal onShowForm={props.onShowForm}>
      <div className="container">
        <form className="form-container" onSubmit={blogSubmitHandler}>
          <label htmlFor="imageUrl">Image Url:</label>
          <input
            type="text"
            id="imageUrl"
            value={enteredimage}
            onChange={imageChangeHandler}
          />
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={enteredTitle}
            onChange={titleChangeHandler}
          />
          <label htmlFor="description">Blog Description:</label>
          <input
            type="text"
            id="description"
            value={enteredDescription}
            onChange={descriptionChangeHandler}
          />
          <button type="submit">POST BLOG</button>
          <button type="button" onClick={props.onShowForm}>
            close
          </button>
          <hr />
        </form>
      </div>
    </Modal>
  );
};
export default BlogForm;
