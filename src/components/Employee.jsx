import React from "react";

function Employee(props) {
  return (
    <div
      style={{
        border: "2px solid #333",
        padding: "15px",
        margin: "10px",
        borderRadius: "8px",
        width: "250px",
        backgroundColor: "#f4f4f4",
      }}
    >
      <h2>Employee Details</h2>

      <p>
        <strong>Name:</strong> {props.name}
      </p>
      <p>
        <strong>Age:</strong> {props.age || "Not Provided"}
      </p>

      <p>
        <strong>Role:</strong> {props.role || "Not Assigned"}
      </p>

      <p>
        <strong>Experience:</strong> {props.experience || "No Experience"}
      </p>
    </div>
  );
}

export default Employee;