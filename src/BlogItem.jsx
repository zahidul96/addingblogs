import React from "react";
import "./BlogItem.css";
const BlogItem = (props) => {
  return (
    <div className="item">
      {props.blog.map((element) => (
        <div>
          <h3>{element.title}</h3>
          <img
            src={element.imageUrl}
            style={{ width: "280px", height: "auto" }}
          ></img>
          <p>{element.description}</p>
          <button type="reset">Edit Blog</button>
          <button onClick={()=>props.onDelete(element.id)}>Delete Blog</button>
        </div>
      ))}
    </div>
  );
};
export default BlogItem;
