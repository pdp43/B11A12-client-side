import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { format } from "date-fns";
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';


const ReportedComments = () => {
  const [reports, setReports] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const reportsPerPage = 10;


  useEffect(() => {
    axios.get("https://b11-a12-server.vercel.app/comments")
      .then(res => {
        const matched = res?.data?.filter((param) => param.reported === 'yes')
        setReports(matched)
      })
      .catch(err => console.error(err));
  }, []);

  const totalPages = Math.ceil(reports?.length / reportsPerPage);
  const startIndex = (currentPage - 1) * reportsPerPage;
  const currentReports = reports?.slice(startIndex, startIndex + reportsPerPage);

  // const handleDelate = async (id) => {
  //   const response = await axios.delete(`https://b11-a12-server.vercel.app/comments/${id}`);
  //   console.log("Delete response:", response.data);
  //   toast.success("comment Deleted Successfully!!")
  //   const updated = reports.filter((param) => param._id !== id)
  //   setReports(updated);
  // };

  const handleDelete = (id,postId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          text: "This Comment has been deleted.",
          icon: "success"
        });
        const res = axios.delete(`https://b11-a12-server.vercel.app/comments/${id}`);
        console.log(res);
        setReports(reports.filter((post) => post._id !== id));
        axios.get(`https://b11-a12-server.vercel.app/posts/${postId}`).then(res => {
          const commentCount = parseInt(res?.data?.commentsCount)
          console.log(commentCount)
          console.log(postId)
          axios.put(`https://b11-a12-server.vercel.app/posts/commentCount/${postId}`, {
            commentsCount: commentCount -1,
        });
        });
      }
    });

  };

  const handleReport = async (id) => {
    try {
      const response = await axios.put(`https://b11-a12-server.vercel.app/comments/warned/${id}`, {
        warning: "yes",
      });

      if (response?.data?.success) {
        toast.success("Comment warned successfully!");
      }
    } catch (error) {
      console.error("Error reporting comment:", error);
      toast.error("Failed to report comment.");
    }
    const updated = reports.map((comment) => {
      if (comment._id === id) {
        return { ...comment, warning: 'yes' }; // update warning
      }
      return comment;
    });
    setReports(updated);
  };

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Reported Comments</h2>

      {reports?.length === 0 ? (
        <p className="text-gray-500">No reported activities found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 shadow-md">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-sm text-primary">Post ID</th>
                <th className="p-3 text-sm text-primary">Email</th>
                <th className="p-3 text-sm text-primary">Comment</th>
                <th className="p-3 text-sm text-primary">Date</th>
                <th className="p-3 text-sm text-primary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentReports?.map((report) => (
                <tr key={report._id} className="border-t text-sm">
                  <td className="p-3">{report?.postId}</td>
                  <td className="p-3">{report?.email}</td>
                  <td className="p-3">
                    {report?.text?.length > 20
                      ? report?.text?.slice(0, 20) + '...'
                      : report?.text}
                  </td>
                  <td className="p-3">
                    {format(new Date(report?.createdAt), "dd/MM/yyyy")}
                  </td>
                  <td className="p-3 space-x-1">
                    <button
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      onClick={() => handleDelete(report._id,report?.postId)}
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleReport(report._id)}
                      disabled={report.warning == 'yes'}
                      className={` text-white px-2 py-1 rounded hover:cursor-pointer
                      ${
                      report.warning!=='no'
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-yellow-600 hover:bg-yellow-300 hover:cursor-pointer'
                    }`}
                  >
                    {report.warning!=='no' ? 'Warned' : 'Warm'}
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
