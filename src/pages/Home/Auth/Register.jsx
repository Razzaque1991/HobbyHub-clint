import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../../../firebase/firebase.config";
import { toast } from "react-hot-toast";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup
} from "firebase/auth";
import { FiEye, FiEyeOff } from "react-icons/fi";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    photoURL: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [passwordValid, setPasswordValid] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false,
  });

  const validatePassword = (password) => ({
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === "password") {
      setPasswordValid(validatePassword(value));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");

    const isValid = Object.values(passwordValid).every(Boolean);
    if (!isValid) {
      setError("Password must meet all criteria.");
      return;
    }

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      await updateProfile(userCredential.user, {
        displayName: formData.name,
        photoURL: formData.photoURL || "https://via.placeholder.com/150"
      });

      toast.success("Registration successful! 🎉");
      setFormData({ name: "", email: "", password: "", photoURL: "" });

      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.message);
      toast.error("Registration failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      await signInWithPopup(auth, googleProvider);
      toast.success("Signed in with Google! 🎉");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      toast.error("Google Sign-in failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 border rounded mt-10 shadow-md bg-white">
      <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

      {error && <p className="text-red-500 mb-2 text-center">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="input input-bordered w-full pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            tabIndex={-1}
          >
            {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
          </button>
        </div>

        <input
          type="text"
          name="photoURL"
          placeholder="Photo URL (optional)"
          value={formData.photoURL}
          onChange={handleChange}
          className="input input-bordered w-full"
        />

        <div className="text-sm mt-1 space-y-1">
          <p className={passwordValid.length ? "text-green-600" : "text-red-600"}>
            • Minimum 8 characters
          </p>
          <p className={passwordValid.uppercase ? "text-green-600" : "text-red-600"}>
            • At least one uppercase letter
          </p>
          <p className={passwordValid.lowercase ? "text-green-600" : "text-red-600"}>
            • At least one lowercase letter
          </p>
          <p className={passwordValid.number ? "text-green-600" : "text-red-600"}>
            • At least one number
          </p>
          <p className={passwordValid.specialChar ? "text-green-600" : "text-red-600"}>
            • At least one special character (!@#$%^&*)
          </p>
        </div>

        <button type="submit" className="btn btn-primary mt-4" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      <div className="divider">OR</div>

      <button
        onClick={handleGoogleSignIn}
        className="btn btn-outline btn-google w-full"
        disabled={loading}
      >
        Sign Up with Google
      </button>
    </div>
  );
};

export default Register;
