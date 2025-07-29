import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { toast } from 'react-toastify';

const feedbackOptions = [
  'This comment is offensive',
  'This is spam or misleading',
  'This comment violates community rules',
];

const CommentsPage = () => {
  const { postId } = useParams();
  const [comments, setComments] = useState([]);
  const [modalComment, setModalComment] = useState(null);
  

  useEffect(() => {
    axios.get(`https://b11-a12-server.vercel.app/comments/${postId}`).then(res => setComments(res?.data));
  }, [postId]);


  const handleReport = async(id) => {
  try {
    const response = await axios.put(`https://b11-a12-server.vercel.app/comments/reported/${id}`, {
      reported: "yes",
    });

    if (response?.data?.success) {
      toast.success("Comment reported successfully!");
    }
  } catch (error) {
    console.error("Error reporting comment:", error);
    toast.error("Failed to report comment.");
  }

   const updated = comments?.map((comment) => {
      if (comment._id === id) {
        return { ...comment, reported: 'yes' }; // update reported
      }
      return comment;
    });
    setComments(updated);
};

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Comments for Post: {postId}</h2>
      <table className="w-full table-auto border shadow text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 text-left text-primary">Email</th>
            <th className="p-2 text-left text-primary">Comment</th>
            <th className="p-2 text-left text-primary">Feedback</th>
            <th className="p-2 text-left text-primary">Report</th>
          </tr>
        </thead>
        <tbody>
          {comments?.map((comment) => {
            const isLong = comment?.text?.length > 20;
            const trimmedComment = isLong
              ? comment?.text?.slice(0, 20) + '...'
              : comment?.text;

            return (
              <tr key={comment._id} className="border-t">
                <td className="p-2">{comment?.email}</td>
                <td className="p-2">
                  {trimmedComment}
                  {isLong && (
                    <button
                      onClick={() => setModalComment(comment?.text)}
                      className="text-blue-600 text-xs ml-2 underline"
                    >
                      Read More
                    </button>
                  )}
                </td>
                <td className="p-2">
                  <select
                    
                    className="border rounded px-2 py-1 text-sm bg-amber-200 text-primary"
                  >
                    <option value="">Select feedback</option>
                    {feedbackOptions.map((opt, idx) => (
                      <option key={idx} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-2">
                  <button
                    disabled={comment?.reported!=='no'}
                    onClick={() => handleReport(comment?._id)}
                    className={`px-3 py-1 rounded text-white text-sm ${
                      comment?.reported!=='no'
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-red-600 hover:bg-red-700'
                    }`}
                  >
                    {comment?.reported!=='no' ? 'Reported' : 'Report'}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Modal */}
      {modalComment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-[400px]">
            <h3 className="text-lg font-bold mb-2 text-primary">Full Comment</h3>
            <p className="text-gray-700">{modalComment}</p>
            <div className="text-right mt-4">
              <button
                onClick={() => setModalComment(null)}
                className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentsPage;
