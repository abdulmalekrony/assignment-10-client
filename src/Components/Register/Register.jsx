import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { createUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  
  // at least 6 chars
  // at least one uppercase
  //at least one lowercase
  const validatePassword = (pw) => {
    if (pw.length < 6) return "Password must be at least 6 characters long.";
    if (!/[A-Z]/.test(pw)) return "Password must contain at least one uppercase letter.";
    if (!/[a-z]/.test(pw)) return "Password must contain at least one lowercase letter.";
    return null;
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const form = e.target;
    const formData = new FormData(form);

    const { email, password, ...restFormData } = Object.fromEntries(
      formData.entries()
    );

    // Validate password first
    const pwError = validatePassword(password);
    if (pwError) {
      Swal.fire({ icon: "error", title: "Weak password", text: pwError });
      return;
    }

    try {
      setSubmitting(true);

      // Create user in auth (e.g., Firebase)
      const result = await createUser(email, password);

      // Success toast
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Registration successful",
        showConfirmButton: false,
        timer: 1200,
      });

      // Build profile to persist on your backend
      const userProfile = {
        email,
        ...restFormData,
        creationTime: result?.user?.metadata?.creationTime,
        lastSignInTime: result?.user?.metadata?.lastSignInTime,
        uid: result?.user?.uid,
      };

      // Save to DB (don’t block navigation if this fails)
      try {
        await fetch("http://localhost:3000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userProfile),
        });
      } catch (err) {
        console.error("DB save error:", err);
      }

      form.reset();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Auth error:", error);
      Swal.fire({
        icon: "error",
        title: "Signup Failed",
        text: error?.message || "Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card bg-base-100 mx-auto mt-20 max-w-sm shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold mb-4">Sign Up Now!</h1>

        <form onSubmit={handleSignUp} className="space-y-3">
          <label className="label">
            <span className="label-text">Email</span>
          </label>
          <input
            type="email"
            name="email"
            className="input input-bordered w-full"
            placeholder="Email"
            required
          />

          <label className="label">
            <span className="label-text">Name</span>
          </label>
          <input
            type="text"
            name="name"
            className="input input-bordered w-full"
            placeholder="Name"
            required
          />

          <label className="label">
            <span className="label-text">Phone</span>
          </label>
          <input
            type="text"
            name="phone"
            className="input input-bordered w-full"
            placeholder="Phone"
          />

          <label className="label">
            <span className="label-text">Address</span>
          </label>
          <input
            type="text"
            name="address"
            className="input input-bordered w-full"
            placeholder="Address"
          />

          <label className="label">
            <span className="label-text">Photo URL</span>
          </label>
          <input
            type="text"
            name="photoURL"
            className="input input-bordered w-full"
            placeholder="Photo URL"
          />

          <label className="label">
            <span className="label-text">Password</span>
          </label>
          <input
            type="password"
            name="password"
            className="input input-bordered w-full"
            placeholder="Password"
            required
          />

          {/* Tiny helper text for the rules */}
          <p className="text-xs text-base-content/60">
            • At least 6 characters • 1 uppercase • 1 lowercase
          </p>

          <button
            className="btn btn-neutral w-full mt-4"
            disabled={submitting}
          >
            {submitting ? "Creating..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
