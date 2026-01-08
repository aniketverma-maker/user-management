import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

export default function UserForm({ user }) {
  const { addUser, updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  // form state
  const [name, setName] = useState(user ? user.name : "");
  const [email, setEmail] = useState(user ? user.email : "");

  // error state
  const [errors, setErrors] = useState({});

  // 🔍 VALIDATION LOGIC
  const validateForm = () => {
    const newErrors = {};

    // name validation
    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    // email validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    setErrors(newErrors);

    // return true if no errors
    return Object.keys(newErrors).length === 0;
  };

  // submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (user) {
      updateUser({ ...user, name, email });
    } else {
      addUser({
        id: crypto.randomUUID(),
        name,
        email,
      });
    }

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* NAME FIELD */}
      <div>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded"
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name}</p>
        )}
      </div>

      {/* EMAIL FIELD */}
      <div>
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email}</p>
        )}
      </div>

      {/* SUBMIT BUTTON */}
      <button className="bg-green-600 text-white px-4 py-2 rounded">
        {user ? "Update User" : "Add User"}
      </button>
    </form>
  );
}
