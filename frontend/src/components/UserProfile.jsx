import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import { baseURL } from "../api/axiosInstance";

export default function UserProfile() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        fetchUserProfile();
    }, []);

    const fetchUserProfile = async () => {
        try {
            const response = await axiosInstance.get("/users/profile");
            setUser(response.data);
        } catch (error) {
            console.error("Error fetching user profile:", error);
        }
    };

    if (!user) {
        return <p>Loading user profile...</p>;
    }

    return (
        <div>
            <h1>User Profile</h1>
            <img src={`${baseURL}/images/${user.profileImage}`} alt="Profile" width="150" />
            <p>
                <strong>ID:</strong> {user.id}
            </p>
            <p>
                <strong>Email:</strong> {user.email}
            </p>
            <p>
                <strong>Name:</strong> {user.name}
            </p>
            <p>
                <strong>Phone:</strong> {user.phone}
            </p>
            <p>
                <strong>Role:</strong> {user.role}
            </p>
        </div>
    );
}
