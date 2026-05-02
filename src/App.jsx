import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import Auth from "./components/Auth";
import supabase from "./supabase/supabaseClient";

function App() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

 
  useEffect(() => {
    
    supabase.auth.getSession().then(({ data: { session } }) => {
      setCurrentUser(session?.user ?? null);
    });

   
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setCurrentUser(session?.user ?? null);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const getUsers = async () => {
    const { data, error } = await supabase.from("users").select("*");
    if (error) console.log(error);
    else setUsers(data || []);
  };

  const addUser = async (user) => {
    const { error } = await supabase.from("users").insert([user]);
    if (error) console.log(error);
    else getUsers();
  };

  const deleteUser = async (id) => {
    await supabase.from("users").delete().eq("id", id);
    getUsers();
  };

  const updateUser = async (id, updatedUser) => {
    await supabase.from("users").update(updatedUser).eq("id", id);
    getUsers();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  
  if (!currentUser) {
    return <Auth onLogin={() => setCurrentUser(true)} />;
  }

  return (
    <div>
      <h1>User CRUD App</h1>
      <p>Welcome: {currentUser.email}</p>
      <button onClick={handleLogout}>Logout</button>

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