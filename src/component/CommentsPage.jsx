import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

const feedbackOptions = [
  'This comment is offensive',
  'This is spam or misleading',
  'This comment violates community rules',
];

const CommentsPage = () => {
  const { postId } = useParams();

  const [comments, setComments] = useState([]);
  const [selectedFeedbacks, setSelectedFeedbacks] = useState({});
  const [reported, setReported] = useState({});
  const [modalComment, setModalComment] = useState(null);

  useEffect(() => {
    // Dummy comment data (replace with real fetch)
    setComments([
      {
        id: 'c1',
        email: 'john@example.com',
        comment: 'This post is amazing. Really helpful!',
      },
      {
        id: 'c2',
        email: 'jane@example.com',
        comment: 'Please provide more examples next time.',
      },
      {
        id: 'c3',
        email: 'sam@example.com',
        comment: 'You are wrong and stupid!',
      },
    ]);
  }, [postId]);

  const handleFeedbackChange = (commentId, feedback) => {
    setSelectedFeedbacks({ ...selectedFeedbacks, [commentId]: feedback });
  };

  const handleReport = (commentId) => {
    setReported({ ...reported, [commentId]: true });
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Comments for Post: {postId}</h2>
      <table className="w-full table-auto border shadow text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 text-left">Email</th>
            <th className="p-2 text-left">Comment</th>
            <th className="p-2 text-left">Feedback</th>
            <th className="p-2 text-left">Report</th>
          </tr>
        </thead>
        <tbody>
          {comments.map((comment) => {
            const isLong = comment.comment.length > 20;
            const trimmedComment = isLong
              ? comment.comment.slice(0, 20) + '...'
              : comment.comment;
            const feedback = selectedFeedbacks[comment.id] || '';
            const isReported = reported[comment.id] || false;

            return (
              <tr key={comment.id} className="border-t">
                <td className="p-2">{comment.email}</td>
                <td className="p-2">
                  {trimmedComment}
                  {isLong && (
                    <button
                      onClick={() => setModalComment(comment.comment)}
                      className="text-blue-600 text-xs ml-2 underline"
                    >
                      Read More
                    </button>
                  )}
                </td>
                <td className="p-2">
                  <select
                    value={feedback}
                    onChange={(e) =>
                      handleFeedbackChange(comment.id, e.target.value)
                    }
                    className="border rounded px-2 py-1 text-sm"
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
                    disabled={!feedback || isReported}
                    onClick={() => handleReport(comment.id)}
                    className={`px-3 py-1 rounded text-white text-sm ${
                      isReported
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-red-600 hover:bg-red-700'
                    }`}
                  >
                    {isReported ? 'Reported' : 'Report'}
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
            <h3 className="text-lg font-bold mb-2">Full Comment</h3>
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
