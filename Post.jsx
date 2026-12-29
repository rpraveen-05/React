import React, { useEffect, useState } from 'react'

function Post() {
  
  const [posts,setposts]=useState([]);

  useEffect(()=>{
        fetch("http://localhost:3000/Clone")
        .then(response =>{return response.json();})
        .then(data => setposts(data))
        .catch(err =>{console.log(err.message)})
         },[]);
  
    return (
      <>
    <div className='d-flex  justify-content-center'>
      {posts.length > 0  ? (
          <div>
              <div>{posts.map((Clone)=> (
                <div className='my-3' key={Clone.id}>
                   <div className='d-flex'>
                      <img className='dp rounded-circle gap-3' src={Clone.userPic} alt="" />
                      <h5 className='dp-text'>{Clone.username}</h5>
                    </div>
                    <img className='post-img' src={Clone.postImage} alt=""/>
                    <div>
                      <i className="bi bi-heart"></i>
                      <i className="bi bi-chat"></i>
                      <i className="bi bi-send"></i>
                    </div>
                    <b>{Clone.likes}Likes</b>
                    <div>
                     <p>{Clone.caption}</p>
                    </div>
                </div>
              ))}
              </div>    
          </div>
            ):
            (
              <div>Loding posts</div>
            )
      }
    </div>
    </>
  )
}

export default Post
