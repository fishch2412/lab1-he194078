
import React from "react";
import FriendItem from "./FriendItem";

function FriendList({ friends, onFollow }) {
    return (
        <div className="friend-list">
            {friends.map((friend) => (
                <FriendItem
                    key={friend.id}
                    friends={friend}
                    onFollow={onFollow}
                />
            ))}
        </div>
    );
}

export default FriendList;
