import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
  });

  // Using Promises (.then)
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.log("Error fetching users:", error));
  }, []);

  // Using Async/Await
  const loadPosts = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5"
      );

      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.log("Error fetching posts:", error);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Registration Successful!

Name: ${formData.name}
Email: ${formData.email}
Course: ${formData.course}`
    );

    setFormData({
      name: "",
      email: "",
      course: "",
    });
  };

  return (
    <div className="container">
      <h1>Student Registration & User Directory</h1>

      <section>
        <h2>Student Registration Form</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="course"
            placeholder="Enter your course"
            value={formData.course}
            onChange={handleChange}
            required
          />

          <button type="submit">Register</button>
        </form>
      </section>

      <hr />

      <section>
        <h2>Users From JSON API (Promises)</h2>

        {users.map((user) => (
          <div key={user.id} className="card">
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Company: {user.company.name}</p>
          </div>
        ))}
      </section>

      <hr />

      <section>
        <h2>Posts Loaded Using Async/Await</h2>

        {posts.map((post) => (
          <div key={post.id} className="card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;