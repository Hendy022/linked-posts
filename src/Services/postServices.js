import axios from "axios";


export  function getAllPostsApi() {
    return axios.get(`https://linked-posts.routemisr.com/posts?limit=15&sort=-createdAt`, {
        headers: {
            token: localStorage.getItem('token')
        }
    });

}

export async function getPostsApi() {
    try {

        let { data } = await axios.get(`https://linked-posts.routemisr.com/posts?limit=15&sort=-createdAt`, {
            headers: {
                token: localStorage.getItem('token')
            }
        });

        return data
    } catch (err) {
        return err.response.data
    }

}

export async function getSinglePostApi(postId) {
    try {

        let { data } = await axios.get(`https://linked-posts.routemisr.com/posts/` + postId, {
            headers: {
                token: localStorage.getItem('token')
            }
        });

        return data
    } catch (err) {
        return err.response.data
    }

}


export async function addPostApi(formData) {
    try {

        let { data } = await axios.post(`https://linked-posts.routemisr.com/posts`, formData, {
            headers: {
                token: localStorage.getItem('token')
            }
        });

        return data
    } catch (err) {
        return err.response.data
    }

}


export async function updatePostApi(formData, postId) {
    try {

        let { data } = await axios.put(`https://linked-posts.routemisr.com/posts/` + postId, formData, {
            headers: {
                token: localStorage.getItem('token')
            }
        });

        return data
    } catch (err) {
        return err.response.data
    }

}



export async function deletePostsApi(postId) {
    try {

        let { data } = await axios.delete(`https://linked-posts.routemisr.com/posts/` + postId, {
            headers: {
                token: localStorage.getItem('token')
            }
        });

        return data
    } catch (err) {
        return err.response.data
    }

}

export async function getUserPostsApi(userId) {
    try {
        let { data } = await axios.get(`https://linked-posts.routemisr.com/users/${userId}/posts`, {
            headers: {
                token: localStorage.getItem('token')
            }
        });

        return data
    } catch (err) {
        return err.response.data
    }
}