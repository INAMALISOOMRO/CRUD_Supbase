import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import supabase from "./supabase/supabaseClient";

function App() {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    const { data, error } = await supabase.from("users").select("*");
    if (error) {
      console.error("Error fetching users:", error);
    } else {
      setUsers(data || []);
    }
  };

  const addUser = async (user) => {
    const { data, error } = await supabase
      .from("users")
      .insert([user])
      .select();

    if (error) {
      console.error("Add Error:", error);
      alert("Error adding user: " + error.message);
    } else {
      console.log("User added:", data);
      getUsers();
    }
  };

  const deleteUser = async (id) => {
    if (!id) {
      alert("Invalid ID");
      return;
    }

    const { error } = await supabase.from("users").delete().eq("id", id);

    if (error) {
      console.error("Delete Error:", error);
      alert("Delete failed: " + error.message);
    } else {
      getUsers();
    }
  };

  const updateUser = async (id, updatedUser) => {
    if (!id) return;

    const { error } = await supabase
      .from("users")
      .update(updatedUser)
      .eq("id", id);

    if (error) {
      console.error("Update Error:", error);
      alert("Update failed: " + error.message);
    } else {
      getUsers();
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div>
      <h1>User CRUD App</h1>
      <UserForm addUser={addUser} />
      <UserList 
        users={users} 
        deleteUser={deleteUser} 
        updateUser={updateUser} 
      />
    </div>
  );
}

export default App;