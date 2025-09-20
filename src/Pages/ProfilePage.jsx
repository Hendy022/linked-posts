import { Button, Card, CardBody, Avatar, Spinner } from "@heroui/react";
import { useEffect, useState, useContext, useRef } from "react";
import { AuthContext } from "../Context/AuthContext";
import { getUserPostsApi } from "../Services/postServices";
import { updateProfilePictureApi } from "../Services/authServices";
import PostCard from "../Components/PostCard";
import { queryClient } from "../main.jsx";
import LoadingScreen from "../Components/LoadingScreen.jsx";
import CreatePost from "../Components/CreatePost.jsx";

export default function ProfilePage() {
  const { userData, setUserData, getLoggedUserData } = useContext(AuthContext);
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const fetchUserPosts = async () => {
    try {
      setLoading(true);
      const response = await getUserPostsApi(userData._id);
      if (response.message) {
        setUserPosts(response.posts);
      }


    } catch (error) {
      console.error("Error fetching user posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleProfilePictureUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('photo', file);

    try {
      setUploading(true);
      const response = await updateProfilePictureApi(formData);
      if (response.message) {
        await getLoggedUserData();
        await queryClient.invalidateQueries(['posts']);
      }
    } catch (error) {
      console.error("Error uploading profile picture:", error);
    } finally {
      setUploading(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  useEffect(() => {
    userData && fetchUserPosts();
  }, [userData]);

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Profile Header */}
      <Card className="mb-6">
        <CardBody className="p-6">
          {userData? <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <Avatar
                src={userData?.photo}
                className="w-32 h-32 text-large"
                name={userData?.name}
              />
              <Button
                isIconOnly

                variant="flat"
                className="absolute text-3xl bg-transparent pb-4 -bottom-2 -right-2"
                size="sm"
                onPress={handleUploadClick}
                isLoading={uploading}
              >
                📷
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleProfilePictureUpload}
                className="hidden"
              />
            </div>
            <div className="flex-1 text-center md:text-left">

              <h1 className="text-3xl font-bold mb-2">{userData?.name || "User"}</h1>
              <p className="text-gray-600 mb-4">{userData?.email}</p>

            </div>
          </div> : <Spinner/>}
        </CardBody>
      </Card>

      <CreatePost />

      {/* User Posts */}
      <div className="space-y-4">
        {loading ? (
          <div className=" ">
            <LoadingScreen />
          </div>
        ) : userPosts?.length > 0 ? (
          userPosts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              commentsLimit={3}
              callback={fetchUserPosts}
            />
          ))
        ) : (
          <Card>
            <CardBody className="text-center py-8">
              <p className="text-gray-500">No posts yet. Create your first post!</p>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  );
}
