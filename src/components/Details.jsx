import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
function Details() {
  const [userDetails, setUserDetails] = useState({
     name : "",
        email: "",
        role : "",
        age : "",
        city : ""
  });

  const [userPosts , setUserPosts] = useState([])
  const [comments , setComments]= useState([]);
  const { id } = useParams();
  useEffect(() => {
    axios.get("http://localhost:5000/users/" + id)
      .then(res => setUserDetails(res.data));

    
  }, [])

   useEffect(() => {
    axios
      .get("http://localhost:5000/posts")
      .then((res) => setUserPosts(res.data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    axios
      .get("http://localhost:5000/comments")
      .then((res) => setComments(res.data))
      .catch((err) => console.log(err));
  }, []);

  const userTotalLikes = (uid)=>{
    const userpost = userPosts.filter((p)=> Number(p.authorId) === Number(uid))
    return userpost.reduce((sum,p)=> sum + p.likes,0)
  }

  const getUserPosts = (uid)=>{
    return userPosts.filter((p)=> Number(p.authorId) === Number(uid))
    
  }

  const getCommentsForPost = (postId) => {
    return comments.filter((c) => Number(c.postId) === Number(postId));
  };
  return (
    <div className="container mt-4">
      <h2 className="mb-3">User Details</h2>

      <ul className="list-group mb-4">
        <li className="list-group-item"><b>Name:</b> {userDetails.name}</li>
        <li className="list-group-item"><b>Age:</b> {userDetails.age}</li>
        <li className="list-group-item"><b>Email:</b> {userDetails.email}</li>
        <li className="list-group-item"><b>Role:</b> {userDetails.role}</li>
        <li className="list-group-item"><b>City:</b> {userDetails.city}</li>
        <li className="list-group-item"><b>Total Likes:</b> {userTotalLikes(userDetails.id)}</li>
      </ul>

      <h3>User’s Posts</h3>
      {getUserPosts(userDetails.id).length === 0 ? (
        <p>No posts available.</p>
      ) : (
        getUserPosts(userDetails.id).map((post) => (
          <div key={post.id} className="card mb-3 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">{post.title}</h5>
              <p><b>Likes:</b> {post.likes}</p>

              <h6>Comments:</h6>
              {getCommentsForPost(post.id).length > 0 ? (
                <ul>
                  {getCommentsForPost(post.id).map((c) => (
                    <li key={c.id}>{c.text}</li>
                  ))}
                </ul>
              ) : (
                <p>No comments yet.</p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Details;