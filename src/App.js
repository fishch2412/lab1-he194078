
import React, { useState } from "react";
import studentData from "./datas/student";
import friendsData from "./datas/friends";
import StudentProfile from "./components/StudentProfile";
import FriendList from "./components/FriendList";
import "./App.css";

function App() {
    const [student, setStudent] = useState(studentData);
    const [friends, setFriends] = useState(friendsData);

    const handleOnline = () => {
        setStudent((prev) => ({
            ...prev,
            isOnline: !prev.isOnline
        }));
    };

    const handleFollow = (id) => {
        setFriends(
            friends.map((friend) =>
                friend.id === id
                    ? { ...friend, isFollowing: !friend.isFollowing }
                    : friend
            )
        );
    };

    return (
        <div className="container">
            <StudentProfile
                student={student}
                onOnline={handleOnline}
            />

            <h1>Friends List</h1>

            <p>Total Friends: {friends.length}</p>

            <FriendList
                friends={friends}
                onFollow={handleFollow}
            />
        </div>
    );
}

export default App;
