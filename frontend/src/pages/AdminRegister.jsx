// components/AdminRegisterForm.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function AdminRegister() {
  const [formData, setFormData] = useState({
    username: "",
    full_name: "",
    email: "",
    password: "",
    profile_pic: null
  });

  const [previewImage, setPreviewImage] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    if (e.target.name === "profile_pic") {
      const file = e.target.files[0];
      setFormData({ ...formData, profile_pic: file });
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };
 const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const formDataToSend = new FormData();
      for (const key in formData) {
        formDataToSend.append(key, formData[key]);
      }

      const res = await fetch("http://10.181.231.100:8000/apiadmin/admin/register/", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(data.msg || "Admin registration successful!");
         navigate('/adminverifyotp', { 
          state: { 
            username: formData.username,
            email: formData.email 
          } 
        });
        
        setFormData({
          username: "",
          full_name: "",
          email: "",
          password: "",
          profile_pic: null
        });
        setPreviewImage("");
      } else {
        setMessage(data.msg || "Registration failed. Please check your inputs.");
        console.error(data);
      }
    } catch (err) {
      console.error("Error submitting form", err);
      setMessage("Something went wrong. Please try again later.");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Admin Registration</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        {["username", "full_name", "email", "password"].map((field) => (
          <div key={field} style={styles.inputGroup}>
            <label style={styles.label}>
              {field.replace(/_/g, " ").toUpperCase()}:
            </label>
            <input
              type={field === "password" ? "password" : "text"}
              name={field}
              placeholder={`Enter ${field.replace(/_/g, " ")}`}
              value={formData[field]}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>
        ))}

        <div style={styles.inputGroup}>
          <label style={styles.label}>PROFILE PICTURE:</label>
          <input
            type="file"
            name="profile_pic"
            accept="image/*"
            onChange={handleChange}
            style={styles.fileInput}
          />
          {previewImage && (
            <div style={styles.previewContainer}>
              <img 
                src={previewImage} 
                alt="Preview" 
                style={styles.previewImage} 
              />
            </div>
          )}
        </div>

        <button 
          type="submit" 
          disabled={loading} 
          style={loading ? styles.buttonDisabled : styles.button}
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
      {message && (
        <p style={{
          ...styles.message,
          color: message.includes("success") ? "#4CAF50" : "#F44336"
        }}>
          {message}
        </p>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "2rem auto",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#ffffff",
  },
  title: {
    textAlign: "center",
    color: "#333",
    marginBottom: "1.5rem",
    fontSize: "1.8rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  inputGroup: {
    marginBottom: "1rem",
  },
  label: {
    display: "block",
    marginBottom: "0.5rem",
    fontWeight: "500",
    color: "#555",
  },
  input: {
    width: "100%",
    padding: "0.8rem",
    borderRadius: "4px",
    border: "1px solid #ddd",
    fontSize: "1rem",
    transition: "border 0.3s",
  },
  fileInput: {
    width: "100%",
    padding: "0.5rem",
    fontSize: "1rem",
  },
  previewContainer: {
    marginTop: "1rem",
    textAlign: "center",
  },
  previewImage: {
    maxWidth: "150px",
    maxHeight: "150px",
    borderRadius: "4px",
    border: "1px solid #ddd",
  },
  button: {
    padding: "0.8rem",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "background-color 0.3s",
    marginTop: "1rem",
  },
  buttonDisabled: {
    padding: "0.8rem",
    backgroundColor: "#cccccc",
    color: "#666666",
    border: "none",
    borderRadius: "4px",
    fontSize: "1rem",
    cursor: "not-allowed",
    marginTop: "1rem",
  },
  message: {
    marginTop: "1rem",
    padding: "0.8rem",
    borderRadius: "4px",
    textAlign: "center",
    fontWeight: "500",
  }
};