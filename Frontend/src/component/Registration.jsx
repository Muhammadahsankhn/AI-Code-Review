import React, { useState } from 'react';
import Button from './Button';
import axios from 'axios';

const Registration = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    profilepic: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profilepic") {
      setFormData({ ...formData, profilepic: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      data.append("fullname", formData.fullname);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("profilepic", formData.profilepic);

      const API_URL = import.meta.env.VITE_API_URL;
      const res = await axios.post(`${API_URL}/users/register`, data, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      if (res.data.success) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        window.location.reload();
        onSuccess(res.data.user);
      }
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Registration failed");
    }
  };

  return (
    <div className="flex relative
  sm:items-center sm:justify-center sm:w-full sm:left-0 sm:top-0
  md:-left-2 md:top-18 md:w-[25rem] ">
      <form
        onSubmit={handleSubmit}
        className="w-[90%] max-w-md backdrop-blur-md  rounded-2xl p-8 flex flex-col items-center gap-4 text-black"
        autoComplete="off"
      >
        <p className="text-3xl font-extrabold text-amber-600 mb-4">
          Create Account
        </p>

        <input
          type="text"
          name="fullname"
          placeholder="Full Name"
          required
          value={formData.fullname}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2  outline-none transition-transform duration-300 ease-in-out focus:scale-105"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2  outline-none transition-transform duration-300 ease-in-out focus:scale-105"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          value={formData.password}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2  outline-none transition-transform duration-300 ease-in-out focus:scale-105"
        />

        <label className="w-full">
          <span className="block text-sm text-gray-600 mb-1">Profile Picture</span>
          <input
            type="file"
            name="profilepic"
            required
            onChange={handleChange}
            className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full 
                       file:border-0 file:text-sm file:font-semibold 
                       file:bg-amber-500 file:text-white 
                       hover:file:bg-amber-600 cursor-pointer"
          />
        </label>

        <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white rounded-lg py-2 transition">
          Register
        </Button>
      </form>
    </div>
  );
};

export default Registration;
