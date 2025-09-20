import axios from "axios";


export function addCommentService(commentContent, postId) {
    return axios.post(`https://linked-posts.routemisr.com/comments`, {
        content: commentContent,
        post: postId,
    }, {
        headers: {
            token: localStorage.getItem('token')
        }
    });

}

export async function addCommentApi(commentContent, postId) {
    try {

        let { data } = await axios.post(`https://linked-posts.routemisr.com/comments`, {
            content: commentContent,
            post: postId,
        }, {
            headers: {
                token: localStorage.getItem('token')
            }
        });

        return data
    } catch (err) {
        return err.response.data
    }

}

export async function deleteCommentsApi(commentId) {
    try {

        let { data } = await axios.delete(`https://linked-posts.routemisr.com/comments/` + commentId, {
            headers: {
                token: localStorage.getItem('token')
            }
        });

        return data
    } catch (err) {
        return err.response.data
    }

}



export async function updateCommentApi(commentContent, commentId) {
    try {

        let { data } = await axios.put(`https://linked-posts.routemisr.com/comments/` + commentId, {
            content: commentContent,
        }, {
            headers: {
                token: localStorage.getItem('token')
            }
        });

        return data
    } catch (err) {
        return err.response.data
    }

}