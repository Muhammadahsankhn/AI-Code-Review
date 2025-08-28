import { useEffect, useState, useRef } from 'react';
import "prismjs/themes/prism-tomorrow.css";
import prism from "prismjs";
import Markdown from "react-markdown";
import axios from "axios";
import Editor from "react-simple-code-editor";
import '../App.css';
import AuthSlider from './AuthSlider'; // <-- your modal component

function ProfileDropdown({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <img
        src={`http://localhost:3000/images/${user?.profilepic || "default.jpg"}`}
        alt="Profile Pic"
        className="rounded-full w-12 h-12 cursor-pointer"
        onClick={() => setOpen(prev => !prev)}
      />
      {user && open && (
        <div className="absolute right-0 mt-2 w-md bg-zinc-800 rounded shadow-lg p-3 flex flex-col  gap-2 z-50 overflow-hidden">
          <h5 className="font-semibold text-2xl place-self-center">{user.fullname}</h5>
          <h5 className="text-lg flex place-self-center">{user.email}</h5>
          <button
            onClick={onLogout}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition cursor-pointer outline-none"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

function Home() {
  const [user, setUser] = useState(null);
  const [review, setReview] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [authOpen, setAuthOpen] = useState(false); // <-- AuthSlider state
  const isCodeEmpty = !code;

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser && storedUser !== "undefined") {
      try {
        const parsed = JSON.parse(storedUser);
        setUser(parsed);
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  useEffect(() => {
    prism.highlightAll();
  });

  async function reviewCode() {
    if (!user) {
      setAuthOpen(true); // <-- open AuthSlider if not logged in
      return;
    }

    try {
      setLoading(true);
      setReview("");
      const API_URL = import.meta.env.VITE_API_URL; // if Vite
      // const API_URL = process.env.REACT_APP_API_URL; // if CRA
      const response = await axios.post(`${API_URL}/ai/get-review`, { code });
      setReview(response.data);
    } catch (error) {
      console.error(error);
      setReview("Failed to fetch review. Please check the server.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <>
      <header className="flex justify-between items-center p-4">
        <p className="text-xl font-bold">Code Review</p>
        <ProfileDropdown user={user} onLogout={handleLogout} />
      </header>

      <main className="flex gap-4 p-4">
        <div className="left flex-1">
          <div className="code">
            {isCodeEmpty && (
              <div className="editor-placeholder">
                <p>Review your code here!</p>
              </div>
            )}
            <Editor
              value={code}
              onValueChange={setCode}
              highlight={code => prism.highlight(code, prism.languages.javascript, "javascript")}
              padding={10}
              style={{
                fontFamily: '"Fira Code", "Fira Mono", monospace',
                fontSize: 16,
                border: "none",
                outline: "none",
                borderRadius: "5px",
                width: "100%",
                minHeight: "100%",
                height: "auto"
              }}
            />
          </div>
          <div
            onClick={reviewCode}
            className="review cursor-pointer mt-2 bg-blue-500 text-white p-2 rounded text-center hover:bg-blue-600 transition"
          >
            {loading ? "Reviewing..." : "Review"}
          </div>
        </div>

        <div className="right flex-1">
          <div className="code p-2" style={{ minHeight: "100%" }}>
            {loading ? (
              <div style={{ textAlign: "center", marginTop: "20px" }}>
                <div className="loader"></div>
                <p>Analyzing your code...</p>
              </div>
            ) : (
              <Markdown>{review}</Markdown>
            )}
          </div>
        </div>
      </main>

      {/* AuthSlider Modal */}
      {authOpen && <AuthSlider onClose={() => setAuthOpen(false)} onLoginSuccess={setUser} />}
    </>
  );
}

export default Home;
