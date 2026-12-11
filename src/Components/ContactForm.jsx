<<<<<<< HEAD
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import { saveContact, updateField } from '../Redux/Slices/ContactSlice';

const ContactForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  //Destructure status, error, formdata and editIndex form the 
  const {formData, editIndex, status, error} = useSelector(
    (state) => state.contact,
  );
    
  const handleChange = (e) => {
    const {name, value} = e.target;
    dispatch(updateField({name, value}));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(saveContact()); //handle both addition new or updating
    navigate("/contactList"); //redirect to list view after saving contact
  };

  return (
    <div>
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-900/5">
          {/* Form Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              {editIndex !== null 
                ? "Edit Contact"
                : "Get in Touch"}
            </h2>
            <p className="text-sm text-gray-500">
              {editIndex !== null
                ? "Update the details below."
                : "Please fill out the form below to send a message"}
            </p>
          </div>

          {/* Form Body */}
          <form  onSubmit={handleSubmit} className="space-y-4"> 
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                placeholder="John Doe"
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
              />
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                placeholder="john@example.com"
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
              />
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700"
              >
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                rows={4}
                placeholder="Write your message here..."
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled = {status === "loading"}
              className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors"
            >
              {status === "loading"
                ? "Saving...."
                : editIndex !== null
                    ? "Update Contact"
                    : "Submit Message"}
            </button>
          </form>
        </div>
      </div>

    </div>
  )
}

=======
import React from 'react'

const ContactForm = () => {
  return (
    <div>
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-900/5">
          {/* Form Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Get in Touch
            </h2>
            <p className="text-sm text-gray-500">
              Please fill out the form below to send a message.
            </p>
          </div> 

          {/* Form Body */}
          <form  className="space-y-4">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
              />
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
              />
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700"
              >
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="Write your message here..."
                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors"
            >
              Submit Message
            </button>
          </form>
        </div>
      </div>

    </div>
  )
}

>>>>>>> 99d425f944da479de494a2395898c6440fdd2e8c
export default ContactForm