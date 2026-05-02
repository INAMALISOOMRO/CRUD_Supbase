function UserList({ users, deleteUser, updateUser }) {
  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>

          <button onClick={() => deleteUser(user.id)}>
            Delete
          </button>

          <button
            onClick={() =>
              updateUser(user.id, { name: "Updated Name" })
            }
          >
            Update
          </button>
        </div>
      ))}
    </div>
  );
}

export default UserList;