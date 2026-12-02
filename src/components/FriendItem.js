
import React from "react";

function FriendItem({ friends, onFollow }) {
    return (
        <div className="friends-item">
            <span>{friends.name}</span>
            <span>{friends.age}</span>
            <span>{friends.address}</span>

            <button onClick={() => onFollow(friends.id)}>
                {friends.isFollowing ? "Unfollow" : "Follow"}
            </button>
        </div>
    );
}

export default FriendItem;
