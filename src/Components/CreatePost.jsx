import { Button } from '@heroui/react'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { addPostApi, updatePostApi } from '../Services/postServices.js';
import { queryClient } from '../main.jsx';

export default function CreatePost({ callback, post, setIsUpdating, isUpdating }) {
    const [caption, setCaption] = useState(post?.body ?? '');
    const [image, setImage] = useState(null);
    const [imageSrc, setImageSrc] = useState(post?.image ?? '');
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState(null);

    const [imageType, setImageType] = useState('');
    const [imageFileName, setImageFileName] = useState('');

    async function urlToFile(url, fileName, imgType) {

        // Fetch the image from the URL
        const response = await fetch(url);
        const blob = await response.blob();
        setImageType(blob.type)
        setImageFileName(`${blob.type.replace('/', '.')}`)
        // Create a File object from the Blob
        const file = new File([blob], fileName, { type: imgType });
        setImage(file);
    }

    useEffect(() => {

        if (imageSrc) {
            urlToFile(imageSrc, imageFileName, imageType)
        }

    }, [])

    async function handleSubmit(e) {
        setLoading(true)
        e.preventDefault();
        const formData = new FormData();

        caption && formData.append('body', caption);
        image && formData.append('image', image);

        let response;
        if (isUpdating) {

            response = await updatePostApi(formData, post.id)
            setIsUpdating(false);
        } else {

            response = await addPostApi(formData)
        }
        if (response.message) {
            setCaption('');
            callback ? await callback(): 
            await queryClient.invalidateQueries(['posts']);
            setImageSrc(null)

        } else {
            setApiError(response.error)
        }
        setLoading(false)

    }
    function handleImage(e) {

        setImage(e.target.files[0]);
        setImageSrc(URL.createObjectURL(e.target.files[0]));

        setApiError(null)
    }

    return <>


        <form onSubmit={handleSubmit} className="bg-white max-w-2xl mx-auto rounded-md shadow-md h-auto py-3 px-3 mt-4 ">

            <textarea value={caption} onChange={(e) => setCaption(e.target.value)} className='bg-gray-100 border w-full resize-none text-start py-4 px-6 rounded-md text-gray-500 hover:text-gray-700 cursor-pointer' rows={3} placeholder="What's on Your Mind .... "></textarea>


            {imageSrc && <div className='relative'>

                <img src={imageSrc} className='w-full rounded-md' alt="" />
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                    className="size-6 absolute top-5 end-5 text-red-500 cursor-pointer" onClick={() => setImageSrc(null)}>
                    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clipRule="evenodd" />
                </svg>

            </div>
            }


            <div className='flex p-3 justify-between items-center'>
                <label className="flex gap-1 cursor-pointer hover:text-blue-800">
                    <input onChange={handleImage} type="file" className='hidden' />
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                    <span>Image {image?.name}</span>
                </label>
                <div className='space-x-3'>
                    <button className='cursor-pointer' type='reset' onClick={()=> setCaption('')}>cancel</button>
                    <Button isLoading={loading} type='submit' color='primary'>{isUpdating ? 'update post' : 'Add Post'}</Button>
                </div>

            </div>
            {apiError && <span className='text-red-500'>{apiError}</span>}
        </form>

    </>
}
