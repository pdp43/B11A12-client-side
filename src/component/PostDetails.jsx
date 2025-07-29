import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AuthContext } from '../provider/AuthProvider';
import { useParams } from 'react-router';
import { FaThumbsUp, FaThumbsDown } from 'react-icons/fa';


const PostDetails = () => {
    const { postId } = useParams();
    const { user } = useContext(AuthContext);
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [hasVoted, setHasVoted] = useState(false);
    const [hasdVoted, setHasdVoted] = useState(false);


    // Fetch post + comments
    useEffect(() => {
        axios.get(`https://b11-a12-server.vercel.app/posts/${postId}`).then(res => setPost(res?.data));
        axios.get(`https://b11-a12-server.vercel.app/comments/${postId}`).then(res => setComments(res?.data));

    }, [postId]);

  useEffect(()=>{
      const hVoted =
        post?.upVotedBy?.includes(user.email) 
        if(hVoted){
            setHasVoted(true)
        }
      const hdVoted =
         post?.downVotedBy?.includes(user.email);
        if(hdVoted){
            setHasdVoted(true)
        }
  },[post?.upVotedBy,post?.downVotedBy,user.email])


    const handleUpVote = async (type) => {
        try {
            const updatedPost = {
                ...post,
                upVote: post.upVote + 1
            };
            setPost(updatedPost);
            setHasVoted(true)
            toast.success('liked added succesfully!!')
            await axios.put(`https://b11-a12-server.vercel.app/posts/vote/${postId}`, {
                email: user.email,
                type: type, // "up" or "down"
            });
        } catch (error) {
            toast.error('Failed to upvote', error);
        }
    };

    const handleDownVote = async (type) => {
        try {
            const updatedPost = {
                ...post,
                downVote: post.downVote + 1
            };
            setPost(updatedPost);
            setHasdVoted(true)
            toast.success('Disliked added succesfully!!')
           await axios.put(`https://b11-a12-server.vercel.app/posts/vote/${postId}`, {
                email: user.email,
                type: type, // "up" or "down"
            });
        } catch (error) {
            toast.error('Failed to downvote', error);
        }
    };


    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const commentData = {
            postId,
            email: user.email,
            name: user.displayName,
            photo: user.photoURL,
            text: newComment.trim(),
            createdAt: new Date().toISOString(),
            warning: 'no',
            reported: 'no',
        };
        const commentCount = parseInt(post?.commentsCount)
        axios.put(`https://b11-a12-server.vercel.app/posts/commentCount/${post?._id}`, {
            commentsCount: commentCount + 1,
        });

        try {
            const res = await axios.post(`https://b11-a12-server.vercel.app/comments`, commentData);
            if (res.data.insertedId) {
                toast.success("Comment Added successfully!");
                setComments([...comments, commentData]);
                setNewComment('');
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Error adding comment');
        }
    };


    if (!post) return <p className="text-center py-8">Loading post...</p>;

    return (
        <div className="py-16 bg-linear-to-bl from-violet-200 to-blue-300">
            <div className="max-w-3xl mx-auto p-6 space-y-6 bg-gray-50 rounded-2xl shadow">

                {/* Post Header */}
                <div className="flex items-center gap-4">
                    <img src={post?.photo} className="w-12 h-12 rounded-full object-cover" alt="author" />
                    <div>
                        <h1 className="text-2xl font-bold text-primary">{post.title}</h1>
                        <p className="text-sm text-secondary">By {post.name} — {new Date(post.createdAt).toLocaleString()}</p>
                    </div>
                </div>

                <p className="text-gray-700">{post.description}</p>
                <div className="text-sm text-blue-600">Tag: #{post.selectedTag}</div>

                <div className="flex gap-4 items-center text-sm text-gray-600">
                    <button disabled={hasVoted} onClick={() => handleUpVote('up')} className="flex items-center gap-1 px-3 py-1 bg-green-200 hover:bg-green-300 text-green-800 rounded-full">
                        <FaThumbsUp /> {post.upVote}
                    </button>
                    <button disabled={hasdVoted} onClick={() => handleDownVote('down')} className="flex items-center gap-1 px-3 py-1 bg-red-200 hover:bg-red-300 text-red-800 rounded-full">
                        <FaThumbsDown /> {post.downVote}
                    </button>
                </div>


                <hr />

                {/* Comments */}
                <h2 className="text-xl font-semibold text-green-600">Comments ({comments.length})</h2>
                <div className="space-y-4">
                    {comments.map((c, index) => (
                        <div key={index} className="flex gap-3 items-start bg-gray-100 p-3 rounded-lg">
                            <img src={c.photo} className="w-10 h-10 rounded-full" alt="commenter" />
                            <div>
                                <div className="text-lg font-medium text-primary">{c.name} <span className="text-sm text-secondary">({c.email})</span></div>
                                {
                                    c.warning !== 'no' ? <p className="text-red-400 text-xs">***This comment has report warning from admin!!***</p> : ' '
                                }
                                <p className="text-gray-700 text-md">{c.text}</p>
                                <div className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleString()}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Comment Form */}
                {user && (
                    <form onSubmit={handleAddComment} className="mt-6 space-y-2">
                        <textarea
                            className="w-full border p-2 rounded-lg text-gray-700 border-amber-400"
                            rows="3"
                            placeholder="Write a comment..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                        >
                            Post Comment
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default PostDetails;
