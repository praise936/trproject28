// frontend/src/pages/profile.jsx

import api from "../services/api";
import '../styles/profile.css'
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
    
    const navigate = useNavigate()
    const [imagefile, setImage] = useState(null)
    const [user, setUser] = useState(null)
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const formData = new FormData();
    formData.append("content", newPost);
    formData.append("image", imagefile);
    const fetchUser = async ()=>{
        try {
            setLoading(true)
            const  {data}  = await api.get('auth/detail/')
            setUser(data)
            setLoading(false)
        } catch (error) {
            setError("couldn't get user")
        }
    }

    const fetchPosts = async () => {
        try {
            const { data } = await api.get("view-create/");
            setPosts(data);
        } catch {
            setError("Failed to load posts");
        }
    };

    const sendData = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post("view-create/", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            setNewPost("");
            fetchPosts();
        } catch {
            alert("Post failed");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
        fetchPosts();
    }, []);

    return (
        <div >
            {user && <div className="welcome">
                <h1>WELCOME {user.username.toUpperCase()}</h1>
                <button onClick={()=>navigate('/login')}>LOGOUT</button>
                </div>}
            <div className="container">
                {posts.map((post, index) => (
                    <div className={`post ${post.author.username == user.username ? 'post--own' : 'post--other'}`} key={post.id || index}>
                        {post.image && (
                            <img
                                src={post.image}
                                alt="post"
                                style={{ width: "300px" }}
                            />
                        )}
                        <h3 className="content">{post.content}</h3>
                        <p className="author"><a href="#">{post.author.username}</a> </p>
                    </div>
                ))}
            </div>
            
            

            <form className="form" onSubmit={sendData}>
                <textarea
                    placeholder="Enter your post here"
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    disabled={loading}
                />
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                />
                <button className="postbtn" disabled={loading}>Post</button>
            </form>

            {error && <p>{error}</p>}
            <footer></footer>
        </div>
    );
}

export default Profile;
