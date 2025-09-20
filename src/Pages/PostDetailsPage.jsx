import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getSinglePostApi } from '../Services/postServices.js';
import LoadingScreen from '../Components/LoadingScreen.jsx';
import PostCard from '../Components/PostCard.jsx';

export default function PostDetailsPage() {

  const { id } = useParams();


  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  async function getSinglePost() {

    let resposne = await getSinglePostApi(id);
    if (resposne.message) {
      setPost(resposne.post);
      setLoading(false)
    }

  }
  useEffect(() => {
    getSinglePost()
  }, [])


  return <>

    {post ? <PostCard post={post} commentsLimit={post.comments.length} /> : <LoadingScreen />}

  </>
}
