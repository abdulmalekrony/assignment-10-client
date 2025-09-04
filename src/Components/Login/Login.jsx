import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Login = () => {
  const { signInUser, googleSignIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [submitting, setSubmitting] = useState(false);

  // Redirect back to where user came from (private route sets state: { from: location })
  const from = location.state?.from?.pathname || "/";

  // Password rules: at least 6 chars, one uppercase, one lowercase
  const validatePassword = (pw) => {
    if (!pw || pw.length < 6) return "Password must be at least 6 characters long.";
    if (!/[A-Z]/.test(pw)) return "Password must contain at least one uppercase letter.";
    if (!/[a-z]/.test(pw)) return "Password must contain at least one lowercase letter.";
    return null;
  };

  const handleSignin = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const form = e.target;
    const email = form.email.value.trim();
    const password = form.password.value;

    // Validate before calling auth
    const pwError = validatePassword(password);
    if (pwError) {
      Swal.fire({ icon: "error", title: "Invalid password", text: pwError });
      return;
    }

    setSubmitting(true);
    try {
      const result = await signInUser(email, password);
      const lastSignInTime = result?.user?.metadata?.lastSignInTime || new Date().toISOString();

      // Update server with last sign in
      try {
        await fetch("http://localhost:3000/users", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, lastSignInTime }),
        });
      } catch (err) {
        console.error("Failed to patch /users:", err);
        // not fatal for sign-in UX
      }

      Swal.fire({ icon: "success", title: "Signed in", showConfirmButton: false, timer: 900 });
      navigate(from, { replace: true });
    } catch (error) {
      console.error("Sign in error:", error);
      Swal.fire("Sign in failed", error?.message || "Please try again", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const result = await googleSignIn();
      const email = result?.user?.email;
      const lastSignInTime = result?.user?.metadata?.lastSignInTime || new Date().toISOString();

      try {
        await fetch("http://localhost:3000/users", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, lastSignInTime }),
        });
      } catch (err) {
        console.error("Failed to patch /users after Google sign-in:", err);
      }

      Swal.fire({ icon: "success", title: "Signed in with Google", showConfirmButton: false, timer: 900 });
      navigate(from, { replace: true });
    } catch (error) {
      console.error("Google sign in error:", error);
      Swal.fire("Google sign in failed", error?.message || "Please try again", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card bg-base-100 mx-auto mt-20 max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-5xl font-bold">Sign In Now!</h1>

        <form onSubmit={handleSignin} className="fieldset mt-4">
          <label className="label">Email</label>
          <input type="email" name="email" className="input" placeholder="Email" required />

          <label className="label mt-3">Password</label>
          <input type="password" name="password" className="input" placeholder="Password" required />

          <div className="mt-3">
            <a className="link link-hover">Forgot password?</a>
          </div>

          <button type="submit" className="btn btn-neutral mt-4 w-full" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="divider">OR</div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="btn bg-white text-black border-[#e5e5e5] w-full"
          disabled={submitting}
        >
          <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path>
              <path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path>
              <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path>
              <path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path>
            </g>
          </svg>
          <span className="ml-2">Login with Google</span>
        </button>
      </div>
    </div>
  );
};

export default Login;
