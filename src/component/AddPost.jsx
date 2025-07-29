import React, { useState, useEffect, use } from 'react';
import Select from 'react-select';
import { useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';
import axios from 'axios';

const AddPost = () => {
  const { user } = use(AuthContext);
  const [postCount, setPostCount] = useState();
  const [isMember, setIsMember] = useState(false);
  const [tagOptions, setTagOptions] = useState(false);


  const navigate = useNavigate();


  useEffect(() => {
    if (user?.email) {
      fetch(`https://b11-a12-server.vercel.app/users`)
        .then(res => res.json())
        .then(data => {
          const matched = data?.find(para => para.email === user.email);
          if (matched) {
            if (matched.membership === 'no') {
              setIsMember(false);
            } else {
              setIsMember(true);
            }
            setPostCount(parseInt(matched.postCount))
          } else {
            setIsMember(false);
          }
        })

      axios.get('https://b11-a12-server.vercel.app/tags') // 
        .then((res) => {
          const tagsOptions = res?.data?.map(tag => ({
            value: tag.name,
            label: tag.name
          }));
          setTagOptions(tagsOptions)
        })
    }
  }, [user]);


  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value;
    const description = form.description.value;
    const selectedTag = form.selectedTag.value;
    await fetch("https://b11-a12-server.vercel.app/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: user?.displayName,
        email: user.email,
        photo: user.photoURL,
        title: title,
        description: description,
        selectedTag: selectedTag,
        upVote: 0,
        downVote: 0,
        commentsCount: 0,
        createdAt: new Date().toISOString(),
        upVotedBy: [], 
        downVotedBy: [],
      }),
    });
    axios.put(`https://b11-a12-server.vercel.app/users/postCount/${user.email}`, {
      postCount: postCount + 1,
    });
    toast.success("Post added successfully!");
    navigate('/dashboard/myPost');
    form.reset();
  };

  if (postCount >= 5 && !isMember) {
    return (
      <div className="text-center p-10 lg:mt-5">
        <h2 className="text-2xl font-bold text-red-500">Post Limit Reached!</h2>
        <p className="mb-4">You have reached the maximum of 5 posts as a free user.</p>
        <button
          onClick={() => navigate('/membership')}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-md font-semibold"
        >
          Become a Member
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8 bg-linear-to-bl from-violet-200 to-blue-300 shadow-md rounded-lg lg:mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center text-primary">Add New Post</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          type="text"
          placeholder="Post Title"

          className="w-full p-3 border border-gray-900 rounded text-blue-700"
          required
        />
        <textarea
          name="description"
          placeholder="Post Description"

          className="w-full p-3 border border-gray-900 rounded text-blue-700 h-28"
          required
        />
        <div>
          <label className="block mb-1 text-sm font-medium">Select Tag</label>
          <Select
            options={tagOptions}
            name='selectedTag'
            placeholder="Choose a tag"
            className='text-secondary'
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary hover:bg-secondary hover:cursor-pointer text-white font-semibold py-3 rounded"
        >
          Submit Post
        </button>
      </form>
    </div>
  );
};

export default AddPost;
