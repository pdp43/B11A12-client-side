import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

const Comments = () => {
  const { postId } = useParams();
  const [comments, setComments] = useState([]);
  const [readMoreComment, setReadMoreComment] = useState('');

  useEffect(() => {
    // Dummy comment data
    setComments([
      {
        id: 1,
        email: 'john@example.com',
        text: 'Very helpful post. I learned a lot about React lifecycle and hooks in depth.',
        feedback: '',
        reported: false,
      },
      {
        id: 2,
        email: 'sara@example.com',
        text: 'Could you also explain custom hooks next time?',
        feedback: '',
        reported: false,
      },
    ]);
  }, [postId]);

  const handleFeedback = (id, value) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, feedback: value } : c
      )
    );
  };

  const handleReport = (id) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, reported: true } : c
      )
    );
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Comments for Post ID: {postId}</h2>
      <table className="w-full table-auto border shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Email</th>
            <th className="p-2">Comment</th>
            <th className="p-2">Feedback</th>
            <th className="p-2">Report</th>
          </tr>
        </thead>
        <tbody>
          {comments.map((comment) => {
            const isLong = comment.text.length > 20;
            const displayText = isLong
              ? comment.text.slice(0, 20) + '...'
              : comment.text;

            return (
              <tr key={comment.id} className="border-t">
                <td className="p-2">{comment.email}</td>
                <td className="p-2">
                  {displayText}
                  {isLong && (
                    <button
                      onClick={() => setReadMoreComment(comment.text)}
                      className="ml-2 text-blue-500 underline"
                    >
                      Read More
                    </button>
                  )}
                </td>
                <td className="p-2">
                  <select
                    value={comment.feedback}
                    onChange={(e) =>
                      handleFeedback(comment.id, e.target.value)
                    }
                    className="border p-1"
                  >
                    <option value="">Select Feedback</option>
                    <option value="Spam">Spam</option>
                    <option value="Offensive">Offensive</option>
                    <option value="Irrelevant">Irrelevant</option>
                  </select>
                </td>
                <td className="p-2">
                  <button
                    className={`btn btn-sm ${
                      comment.reported ? 'btn-disabled' : 'btn-warning'
                    }`}
                    disabled={!comment.feedback || comment.reported}
                    onClick={() => handleReport(comment.id)}
                  >
                    {comment.reported ? 'Reported' : 'Report'}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Modal */}
      {readMoreComment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl w-96">
            <h3 className="text-lg font-semibold mb-2">Full Comment</h3>
            <p className="mb-4">{readMoreComment}</p>
            <button
              onClick={() => setReadMoreComment('')}
              className="btn btn-sm btn-secondary"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Comments;
