import { useState } from "react";

function LikeButton() {
      let [isLiked, setIsLiked] = useState(false);
      let [clicks, setClicks] = useState(0)
      let toggleLike=() =>{
            setIsLiked(!isLiked)
            setClicks(clicks+1)
            }


       return (
    <div>
      <h2>Like Button</h2>
<span style={{fontSize:"2rem"}}>{clicks}</span>
      <span onClick={toggleLike} style={{ fontSize: "30px", cursor: "pointer" }}>
        {isLiked ? (
          <i className="fa-solid fa-heart" style={{ color: "red" }}></i>
        ) : (
          <i className="fa-regular fa-heart"></i>
        )}
      </span>
    </div>
  );
}

export default LikeButton;
