import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { deleteContact, resetForm, setEditIndex } from '../Redux/Slices/ContactSlice';

const ContactList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Extract items from redux store
  const { items } = useSelector((state) => state.contact);

  const handleDelete = (index) => {
    dispatch(deleteContact(index));
  };

  const handleEdit = (index) => {
    dispatch(setEditIndex(index));  // Loads Item into formdata
    navigate(`/editContact/${index}`);  // Redirect to form page to
  };

  const handleAddNew = () => {
    dispatch(resetForm()); // clears any residual form state
    navigate("/contactForm");
  };

  

  return (
    <div>
      <div className="p-6">
        <table className="w-full border-collapse border border-gray-300">
          {/* Table Header */}
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-2 text-left">ID</th>
              <th className="border border-gray-300 p-2 text-left">Name</th>
              <th className="border border-gray-300 p-2 text-left">Email</th>
              <th className="border border-gray-300 p-2 text-left">Message</th>
              <th className="border border-gray-300 p-2 text-center" colSpan="2">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {items.length > 0 ? (
              items.map((item, index) => (
                <tr 
                key={index} 
                className="hover:bg-gray-50">
                  <td className="border border-gray-300 p-2">{item.id || index + 1}</td>
                  <td className="border border-gray-300 p-2">{item.name}</td>
                  <td className="border border-gray-300 p-2">{item.email}</td>
                  <td className="border border-gray-300 p-2">{item.message}</td>
                  
                  {/* Action buttons cell */}
                  <td className="border border-gray-300 p-2 text-center space-x-2" colSpan="2">
                    <button
                      onClick={() => handleDelete(index)}
                      className="rounded bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-200 transition-colors"
                    >
                      Delete
                    </button>
                    <button
                      
                      onClick={() => {
                        navigate("/editContact");
                      }}
                      className="rounded bg-amber-300 px-3 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-400 transition-colors"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  No Contacts Found. Click "Add New Contact" to create one.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="mt-6 flex justify-center">
          <button
            className="rounded-lg bg-sky-100 px-5 py-2.5 text-sm font-semibold text-sky-700 shadow-sm transition-colors hover:bg-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
            onClick={() => {
              navigate("/contactForm");
            }}
          >
            Go back
          </button>
          
          <button
            className="rounded-lg bg-sky-100 px-5 py-2.5 text-sm font-semibold text-sky-700 shadow-sm transition-colors hover:bg-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
            onClick={() => {
              navigate("/contactForm");
            }}
          >
            Add New
          </button>
        </div>

        
      </div>
    </div>
  );
};

export default ContactList;