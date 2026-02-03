import { useState } from "react";
import { authService } from "../services/auth.service";
import { Link } from "react-router-dom";

export function ForgetPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await authService.forgetPassword(email); // call your API
      setSuccess(true);
    } catch (err: unknown) {
      console.error(err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="bg-white rounded-xl shadow p-8 max-w-md text-center">
          <h2 className="text-2xl font-bold mb-2">Check Your Email 📧</h2>
          <p className="text-gray-600 mb-4">
            We have sent a password reset link to <strong>{email}</strong>.
          </p>
          <p className="text-sm text-gray-500">
            Follow the instructions to reset your password.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-xl shadow p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6 text-center">Forgot Password</h1>

        {error && (
          <div className="mb-4 text-red-600 text-sm font-medium">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="mt-6 text-sm text-center text-gray-500">
          Remember your password?{" "}
          <a href="/login" className="text-indigo-600 hover:underline">
            Login
          </a>
        </div>
        <p>
        <Link to="/reset-password" className="text-gray-500 hover:underline">
           Reset Your Password
        </Link>
      </p>
      </div>
    </div>
  );
}

export default ForgetPassword;
