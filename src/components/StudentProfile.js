
import React from "react";

function StudentProfile({ student, onOnline }) {
    return (
        <div className="student-profile">
            <img
                src={student.avatar}
                alt="Avatar"
                className="student-avatar"
            />
            
            <h2>{student.fullName}</h2>
            <p>Student Profile Card</p>
            <p><strong>Student ID:</strong> {student.studentId}</p>

            <div className="profile-header">
                    <h3>Information</h3>
                    <p>{student.fullName} ({student.studentId}) - class {student.className} subject {student.subject}.</p>
            </div>
            <p><strong>Class:</strong> {student.className}</p>
            <p><strong>Subject:</strong> {student.subject}</p>


            <div className="hobbies">
                <h3>Hobbies</h3>

                {student.hobbies.map((hobby, index) => (
                    <span key={index}>{hobby}</span>
                ))}
            </div>

            <div className="current-status">
                <h3>Current Student Status</h3>

                <p>
                {student.isOnline
                    ? "Online - Student is available now"
                    : "Offline - Student is currently unavailable"}
                </p>
            </div>

            <button onClick={() => onOnline(student.studentId)}>
                {student.isOnline ? "Switch to Offline" : "Switch to Online"}
            </button>

        </div>
    );
}

export default StudentProfile;
