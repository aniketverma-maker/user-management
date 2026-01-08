import { useParams, useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import UserForm from "../components/user/UserForm";


function AddEditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getUserById } = useContext(UserContext);

  const existingUser = id ? getUserById(id) : null;

  useEffect(() => {
    if (id && !existingUser) {
      navigate("/");
    }
  }, [id, existingUser, navigate]);

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">
        {id ? "Edit User" : "Add User"}
      </h2>

      <UserForm user={existingUser} />
    </div>
  );
}

export default AddEditUser;
