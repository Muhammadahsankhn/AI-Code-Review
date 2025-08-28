import React, { useState } from 'react';
import InputField from './Input';
import Button from './Button';
import axios from 'axios';

const Login = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await axios.post(
        `${API_URL}/users/login`,
        formData,
        { withCredentials: true }
      );

      if (res.data.success) {
        // Save user to localStorage
        localStorage.setItem('user', JSON.stringify(res.data.user));
        onSuccess(res.data.user); // ✅ hide AuthSlider
      } else {
        alert(res.data.message || 'Login failed');
      }
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative left-8 top-32">
      <form
        onSubmit={handleSubmit}
        className="rounded w-full max-w-[-18rem] flex flex-col justify-center items-center place-self-center gap-4"
        autoComplete="off"
      >
        <p className="text-5xl font-extrabold text-center mb-6 text-amber-600">Login</p>

        <InputField
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <InputField
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <Button type="submit" className="w-[80%]">
          {loading ? 'Logging in...' : 'Login'}
        </Button>
      </form>
    </div>
  );
};

export default Login;
