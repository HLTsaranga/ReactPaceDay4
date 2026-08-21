import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { saveContact, updateField, setEditIndex } from '../Redux/Slices/ContactSlice';

const EditContact = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams(); // Gets index from routes (e.g. /edit/:id)

    // Grab items and formData from Redux store
    const { items, formData, status, error } = useSelector(
        (state) => state.contact,
    );

    // Load the specific item into formData when component mounts or ID changes
    useEffect(() => {
        if (id !== undefined) {
            const numericId = parseInt(id, 10);
            dispatch(setEditIndex(numericId));

            // Safety check: if the item exists in the array, populate formData 
            if (items && items[numericId]) {
                dispatch(updateField({ name: "name", value: items[numericId].name }));
                dispatch(updateField({ name: "email", value: items[numericId].email }));
                dispatch(updateField({ name: "message", value: items[numericId].message }));
            }
        }
    }, [dispatch, id, items]);
      
    const handleChange = (e) => {
        const { name, value } = e.target;
        dispatch(updateField({ name, value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(saveContact());
        navigate("/contactList");
    };

    return (
        <>    
            <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
                <h2>Edit Item</h2>
                <form onSubmit={handleSubmit} className='space-y-4'>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData?.name || ""}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Email
                        </label>
                        <input
                            type="text"
                            name="email"
                            value={formData?.email || ""}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Message
                        </label>
                        <textarea
                            name="message"
                            value={formData?.message || ""}
                            rows="4"
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
                        />
                    </div>

                    <button type="submit" style={{ padding: "10px 20px" }} className="bg-blue-600 text-white rounded-lg">
                        Save Changes
                    </button>
                </form>
            </div>
        </>
    );
};

export default EditContact;