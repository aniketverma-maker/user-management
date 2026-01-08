import { Link } from "react-router-dom";
import UserTable from "../components/user/UserTable";
import SearchBar from "../components/user/SearchBar";

function Users() {
  return (
    <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">User Management</h1>
        <Link to="/add" className="bg-blue-600 text-white px-4 py-2 rounded">
          Add User
        </Link>
      </div>

      

      <UserTable />
    </div>
  );
}

export default Users;
