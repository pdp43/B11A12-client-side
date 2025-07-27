import React, { use } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../provider/AuthProvider";

const MakeAnnouncement = () => {

    const navigate = useNavigate();
  const{user} = use(AuthContext);

  const handleSubmit =async (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value;
    const description = form.description.value;
     await fetch("http://localhost:3000/announce", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:user?.displayName,
          email:user.email,
          photo:user.photoURL,
          title: title,
          description: description,
          createdAt: new Date().toISOString()
        }),
      });
      toast.success("Announcement added successfully!");
      navigate('/dashboard/adminProfile');
      //form.reset();  
  };

  return (
    <div className="p-6 max-w-2xl mx-auto lg:min-w-2xl bg-linear-to-bl from-blue-300 to-amber-200 rounded-2xl mt-16">
      <h2 className="text-2xl font-bold mb-4 text-center text-primary">Make Announcement</h2>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white  p-6 rounded-lg bg-linear-to-bl from-blue-300 to-amber-200">
        <div>
          <label className="block mb-1 font-medium text-green-600">Title</label>
          <input
            type="text"
            name="title"
            required
            className="w-full p-2 border rounded border-black text-primary"
            placeholder="Announcement title"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-green-600">Description</label>
          <textarea
            name="description"
            required
            rows="4"
            className="w-full p-2 border rounded border-black text-primary"
            placeholder="Write your announcement here"
          />
        </div>
        <div className="flex justify-center">
        <button
          type="submit"
          className="bg-primary text-white px-4 py-2 rounded hover:bg-secondary hover:cursor-pointer"
        >
          Submit
        </button>
        </div>
      </form>
    </div>
  );
};

export default MakeAnnouncement;
