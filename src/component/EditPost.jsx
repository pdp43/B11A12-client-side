import React, { useState, useEffect, use } from 'react';
import Select from 'react-select';
import { useNavigate, useParams } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';
import axios from 'axios';


const EditPost = () => {
    const { user } = use(AuthContext);
    const { postId } = useParams();
    const [post, setPost] = useState(null);
    const [tagOptions, setTagOptions] = useState(false);


    console.log(postId)
    const navigate = useNavigate();


    useEffect(() => {
        if (user?.email) {
            axios.get(`https://b11-a12-server.vercel.app/posts/${postId}`)
                .then(res => setPost(res.data))
            axios.get('https://b11-a12-server.vercel.app/tags') // 
                .then((res) => {
                    const tagsOptions = res?.data?.map(tag => ({
                        value: tag.name,
                        label: tag.name
                    }));
                    setTagOptions(tagsOptions)
                })
        }
    }, [postId, user?.email]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const title = form.title.value;
        const description = form.description.value;
        const selectedTag = form.selectedTag.value;
        const updatedPost = {
            title: title,
            description: description,
            selectedTag: selectedTag,
        };
        await axios.patch(`https://b11-a12-server.vercel.app/posts/update/${postId}`, updatedPost);
        toast.success("Post Edit successfully!");
        navigate('/dashboard/myPost');
        form.reset();
    };


    return (
        <div className="max-w-3xl mx-auto p-8 bg-linear-to-bl from-violet-200 to-blue-300 shadow-md rounded-lg lg:mt-10">
            <h2 className="text-2xl font-bold mb-6 text-center text-primary">Edit Post</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    name="title"
                    type="text"
                    defaultValue={post?.title}
                    className="w-full p-3 border border-gray-900 rounded text-blue-700"
                    required
                />
                <textarea
                    name="description"
                    defaultValue={post?.description}
                    className="w-full p-3 border border-gray-900 rounded text-blue-700 h-28"
                    required
                />
                <div>
                    <label className="block mb-1 text-sm font-medium">Select Tag</label>
                    <Select
                        options={tagOptions}
                        defaultValue={post?.selectedTag}
                        name="selectedTag"
                        className="text-secondary"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-primary hover:bg-secondary hover:cursor-pointer text-white font-semibold py-3 rounded"
                >
                    Edit Post
                </button>
            </form>
        </div>
    );
};

export default EditPost;
