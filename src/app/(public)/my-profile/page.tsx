'use client';
import { useUser } from "@clerk/nextjs";

const MyProfilePage = () => {
    const { user } = useUser();
    return (
        <div className="max-w-3xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-4">My Profile</h1>
            {user ? (
                <div className="bg-white shadow-md rounded-lg p-6">
                    <p className="mb-2"><strong>Name:</strong> {user.firstName} {user.lastName}</p>
                    <p className="mb-2"><strong>Email:</strong> {user.primaryEmailAddress?.emailAddress}</p>
                    <p className="mb-2"><strong>User ID:</strong> {user.id}</p>
                </div>
            ) : (
                <p>Loading user information...</p>
            )}
        </div>
    );
};
export default MyProfilePage;
