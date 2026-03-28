"use client";

import { useMutation } from "@tanstack/react-query";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

type LoginType = {
  email: string;
  password: string;
};
const defaultData = {
  email: "",
  password: "",
};
const Login = () => {
  const [formData, setFormData] = useState<LoginType>(defaultData);

  const navigate = useNavigate();
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const apiCall = async (data: LoginType) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      credentials: "include",
    });
    if (!res.ok) {
      toast.error("Failed to login. Please try again.");
    }
    const result = await res.json();

    return result;
  };

  const mutation = useMutation({
    mutationFn: apiCall,

    onSuccess: (data) => {
      toast.success("Login successfull.");

      const role = data.user.role;
      if (role === "admin") navigate("/admin/dashboard");
      else if (role === "buyer") navigate("/buyer/dashboard");
      else if (role === "seller") navigate("/seller/dashboard");
      else navigate("/");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-xl text-center font-semibold mb-4 text-gray-800">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 text-gray-600">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
              placeholder="example@gmail.com"
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-gray-600">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full bg-gray-900 text-white py-2 rounded-md text-sm hover:bg-gray-800 transition"
          >
            {mutation.isPending ? "Login..." : "Login"}
          </button>
        </form>

        <p className="text-xs text-gray-500 mt-4 text-center">
          Don't have an account?{" "}
          <a href="/register" className="text-blue-400">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
