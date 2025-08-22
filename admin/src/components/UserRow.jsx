import React, { useState } from "react";
import UserForm from "./UserForm";

const UserRow = ({ user, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <tr>
      <td>
        {isEditing ? (
          <UserForm
            initialData={user}
            onSubmit={(data) => {
              onUpdate(user._id, data);
              setIsEditing(false);
            }}
          />
        ) : (
          user.username
        )}
      </td>
      <td>{user.email}</td>
      <td>
        {!isEditing && (
          <>
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={() => onDelete(user._id)}>Delete</button>
          </>
        )}
      </td>
    </tr>
  );
};

export default UserRow;
