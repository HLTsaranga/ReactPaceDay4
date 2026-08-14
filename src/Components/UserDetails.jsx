import React from 'react';
import { useParams } from 'react-router-dom';
import { useGetUserPostsQuery } from '../Redux/Slices/UserSlice';

const UserDetails = () => {
    const { userid } = useParams();
    const {
        data: posts,
        isLoading,
        error,
    } = useGetUserPostsQuery(userid, { skip: !userid });

    if (!userid) {
        return (
            <div className="flex h-full items-center justify-center p-6 text-gray-500 italic">
                Select a user to view their posts.
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="flex h-full items-center justify-center p-6 text-gray-500 italic">
                Loading posts...
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg">
                Failed to load posts. Please try again later.
            </div>
        );
    }

    return (
        <div>
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-800 border-b pb-2 text-center">
                    Posts
                </h2>

                {posts?.length === 0 ? (
                    <p className="text-gray-500 italic">No posts found for this user.</p>
                ) : (
                    <ul className="space-y-4">
                        {posts?.map((post) => (
                            <li 
                                key={post.id}
                                className="p-4 bg-cyan-300 border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                <h4 className="text-base font-semibold text-gray-900 mb-1 capitalize">
                                    {post.title}
                                </h4>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    {post.body}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default UserDetails;