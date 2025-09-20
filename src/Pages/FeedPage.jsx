
import { getAllPostsApi} from "../Services/postServices.js"
import PostCard from "../Components/PostCard.jsx";
import LoadingScreen from "../Components/LoadingScreen.jsx";
import CreatePost from "../Components/CreatePost.jsx";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@heroui/react";

export default function FeedPage() {


    const { data, isLoading, isError, error, refetch } = useQuery({
        queryKey: ['posts'],
        queryFn: getAllPostsApi,
        select: (data) => data?.data.posts,
        refetchOnMount: false,
        refetchOnWindowFocus: false
    })



    return <>

        <CreatePost callback={refetch} />


        {isLoading ? <LoadingScreen />
            : isError ?
                <div className="text-center">
                    <h1>{error.message}</h1>
                    <Button onPress={refetch}> retry</Button>
                </div> :
                data.map((post) => <PostCard key={post.id} post={post} callback={refetch} commentsLimit={1} />)
        }


    </>
}
