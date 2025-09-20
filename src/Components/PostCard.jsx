import { useContext, useState } from 'react'
import CardHeader from './Post/CardHeader.jsx'
import CardBody from './Post/CardBody.jsx'
import CardFooter from './Post/CardFooter.jsx'
import CardAction from './Post/CardAction.jsx'
import Comment from './Comment.jsx'
import { Button, Input, useDisclosure } from '@heroui/react'
import { addCommentService } from '../Services/commentServices.js'
import { AuthContext } from '../Context/AuthContext.jsx'
import ModalCard from './ModalCard.jsx'
import DropDownComponent from './DropDownComponent.jsx'
import { deletePostsApi } from '../Services/postServices.js'
import CreatePost from './CreatePost.jsx'
import { useMutation } from '@tanstack/react-query'
import { queryClient } from '../main.jsx'

export default function PostCard({ post, commentsLimit, callback }) {

    const { isOpen, onOpen, onOpenChange } = useDisclosure();

    const { userData } = useContext(AuthContext);


    const [commentContent, setCommentContent] = useState('')
    const [loading, setLoading] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);


    let {isPending , mutate: addComment} = useMutation({
        mutationFn:()=> addCommentService(commentContent, post.id),
        onSuccess: async(response) => {
            await queryClient.invalidateQueries(['posts'])
            setCommentContent('');
        },

        onError:(err)=>{
            // Handle error silently
        }
    })

    async function handleDelete(onClose) {

        setLoading(true)
        await deletePostsApi(post.id);
        await callback()
        setLoading(false)
        onClose();

    }

    async function handleUpdate(onClose) {

        setLoading(true)
        await deletePostsApi(post.id);
        await callback()
        setLoading(false)
        onClose();

    }


    return <>

        {isUpdating ? <CreatePost post={post} callback={callback} setIsUpdating={setIsUpdating} isUpdating={isUpdating} /> :
            <>
                <div className="bg-white max-w-2xl mx-auto rounded-md shadow-md h-auto py-3 px-3 mt-4 ">
                    <div className="w-full h-16 mb-2 items-center flex justify-between ">
                        <CardHeader photo={post.user.photo} name={post.user.name} post={post} postDate={post.createdAt} title={'Post'} />
                        {userData._id == post.user._id && <DropDownComponent onOpen={onOpen} setIsUpdating={setIsUpdating} />}
                    </div>
                    <CardBody caption={post.body} image={post.image} />
                    <CardFooter numOfComments={post.comments.length} />
                    <CardAction postId={post.id} />
                    <div className="flex gap-2 mb-3">
                        <Input value={commentContent} onChange={(e) => setCommentContent(e.target.value)} variant='bordered' placeholder='Comment ....' className='' />
                        <Button isLoading={isPending} onPress={addComment} variant='bordered'>Add Comment</Button>
                    </div>
                    {post.comments.length > 0 &&
                        post.comments.slice(0, commentsLimit).map((comment) => <Comment callback={callback} key={comment._id} post={post} comment={comment} />)
                    }

                </div>

                <ModalCard loading={loading} isOpen={isOpen} onOpenChange={onOpenChange} handleDelete={handleDelete} />
            </>

        }
    </>
}
