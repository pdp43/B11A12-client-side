import React, { useState } from 'react';

const dummyReports = Array.from({ length: 25 }).map((_, index) => ({
  id: String(index + 1),
  commentId: `cmt-${100 + index}`,
  postId: `post-${index}`,
  commenterEmail: `user${index}@example.com`,
  commentText: 'This is a dummy comment that could be too long or offensive.',
  feedback: 'Spam or inappropriate',
  date: '2025-07-23',
  status: 'Pending',
}));

const ReportedComments = () => {
  const [reports, setReports] = useState(dummyReports);
  const [currentPage, setCurrentPage] = useState(1);
  const reportsPerPage = 10;

  const totalPages = Math.ceil(reports.length / reportsPerPage);
  const startIndex = (currentPage - 1) * reportsPerPage;
  const currentReports = reports.slice(startIndex, startIndex + reportsPerPage);

  const handleAction = (id, action) => {
    const updated = reports.map((r) =>
      r.id === id ? { ...r, status: action } : r
    );
    setReports(updated);
  };

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Reported Comments</h2>

      {reports.length === 0 ? (
        <p className="text-gray-500">No reported activities found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 shadow-md">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-sm text-primary">Comment ID</th>
                <th className="p-3 text-sm text-primary">Email</th>
                <th className="p-3 text-sm text-primary">Comment</th>
                <th className="p-3 text-sm text-primary">Feedback</th>
                <th className="p-3 text-sm text-primary">Date</th>
                <th className="p-3 text-sm text-primary">Status</th>
                <th className="p-3 text-sm text-primary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentReports.map((report) => (
                <tr key={report.id} className="border-t text-sm">
                  <td className="p-3">{report.commentId}</td>
                  <td className="p-3">{report.commenterEmail}</td>
                  <td className="p-3">
                    {report.commentText.length > 20
                      ? report.commentText.slice(0, 20) + '...'
                      : report.commentText}
                  </td>
                  <td className="p-3">{report.feedback}</td>
                  <td className="p-3">{report.date}</td>
                  <td className="p-3 text-blue-600">{report.status}</td>
                  <td className="p-3 space-x-1">
                    <button
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      onClick={() => handleAction(report.id, 'Deleted')}
                    >
                      Delete
                    </button>
                    <button
                      className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                      onClick={() => handleAction(report.id, 'Warned')}
                    >
                      Warn
                    </button>
                    <button
                      className="bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600"
                      onClick={() => handleAction(report.id, 'Ignored')}
                    >
                      Ignore
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination Controls */}
          <div className="flex justify-between items-center mt-4">
            <p className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </p>
            <div className="space-x-2">
              <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Prev
              </button>
              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportedComments;
