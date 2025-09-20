import React, { useContext, useState } from 'react'
import CardHeader from './Post/CardHeader.jsx'
import { Button, Input, useDisclosure } from '@heroui/react';
import ModalCard from './ModalCard.jsx';
import DropDownComponent from './DropDownComponent.jsx';
import { AuthContext } from '../Context/AuthContext.jsx';
import { deleteCommentsApi, updateCommentApi } from '../Services/commentServices.js';


export default function Comment({ comment, post, callback }) {
    const [isCommentUpdating, setIsCommentUpdating] = useState(false);

    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const [loading, setLoading] = useState(false);

    const [commentContent, setCommentContent] = useState(comment.content);

    async function updateComment() {
        setLoading(true)
        const response = await updateCommentApi(commentContent, comment._id);
        if (response.message) {
            await callback();
            setCommentContent('');
            setIsCommentUpdating(false)
        }

        setLoading(false)
    }



    async function handleDelete(onClose) {
        setLoading(true)
        await deleteCommentsApi(comment._id);
        await callback()
        setLoading(false)
        onClose();

    }

    const { userData } = useContext(AuthContext)


    return <>

        <div className="bg-gray-100 -m-3 px-6 py-3 -mt-1">
            <div className='flex justify-between'>

                <CardHeader photo={comment.commentCreator.photo} post={post} comment={comment} name={comment.commentCreator.name} postDate={comment.createdAt}
                    title={'Comment'} />
                {userData._id == comment.commentCreator._id && userData._id == post.user._id && <DropDownComponent onOpen={onOpen} setIsUpdating={setIsCommentUpdating} />}
            </div>
            <p className='px-4 py-1 mt-2'> {comment.content}</p>
            {isCommentUpdating && <div className="flex gap-2 mb-3">
                <Input value={commentContent} onChange={(e) => setCommentContent(e.target.value)} variant='bordered' placeholder='Comment ....' className='' />
                <Button isLoading={loading} onPress={updateComment} variant='bordered'>Add Comment</Button>
            </div>}
        </div>

        <ModalCard loading={loading} isOpen={isOpen} onOpenChange={onOpenChange} handleDelete={handleDelete} />
    </>
}
