import React, { useContext } from "react";
import { AdminContext } from "../../components/Context/AdminContext";
import './AdminPanel.css';

const UsersTab = () => {
  const { users, blockUser, unblockUser } = useContext(AdminContext);

  return (
    <div>
      <h2>User Management</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.filter(u => u.role !== "admin").map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.blocked ? "Blocked" : "Active"}</td>
              <td>
                {u.blocked 
                  ? <button onClick={() => unblockUser(u.id)}>Unblock</button>
                  : <button onClick={() => blockUser(u.id)}>Block</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTab;
