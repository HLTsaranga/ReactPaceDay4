import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

const ContactsList = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl rounded-lg bg-white p-6 shadow-md">

        <h2 className="mb-5 text-2xl font-bold text-gray-700">
          Contact List
        </h2>

        <table className="w-full border-collapse border border-gray-300">

          {/* Table Header */}
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 p-2">ID</th>
              <th className="border border-gray-300 p-2">Name</th>
              <th className="border border-gray-300 p-2">Email</th>
              <th className="border border-gray-300 p-2">Message</th>
              <th className="border border-gray-300 p-2" colSpan="2">
                Action
              </th>
            </tr>
          </thead>


          {/* Table Body */}
          <tbody>

            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2"></td>

              <td className="border border-gray-300 p-2"></td>

              <td className="border border-gray-300 p-2"></td>

              <td className="border border-gray-300 p-2"></td>

              <td className="border border-gray-300 p-2 text-center">
                <button
                  className="rounded bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-200"
                >
                  Delete
                </button>
              </td>

              <td className="border border-gray-300 p-2 text-center">
                <button
                  className="rounded bg-amber-300 px-3 py-1 text-xs font-semibold text-gray-700 hover:bg-amber-400"
                >
                  Edit
                </button>
              </td>

            </tr>

          </tbody>

        </table>


        <div className="mt-6 flex justify-center">

          <button
            onClick={() => navigate("/")}
            className="rounded-lg bg-sky-100 px-5 py-2.5 text-sm font-semibold text-sky-700 shadow-sm hover:bg-sky-200"
           
          >
            Go Back
          </button>

        </div>

      </div>
    </div>
  );
};

export default ContactsList;