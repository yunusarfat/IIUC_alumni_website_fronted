import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AlumniRegisterForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    student_id: "",
    full_name: "",
    email: "",
    phone_number: "",
    department: "",
    batch: "",
    current_workplace: "",
    image: null, // Changed from image_url to image for file upload
    district: "",
    upazila: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState("");

  const handleChange = (e) => {
    if (e.target.name === "image") {
      const file = e.target.files[0];
      setFormData({ ...formData, image: file });
      
      // Create preview URL
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewImage(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setPreviewImage("");
      }
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const formDataToSend = new FormData();
      
      // Append all form data to FormData object
      Object.keys(formData).forEach(key => {
        if (key === "image" && formData[key]) {
          formDataToSend.append(key, formData[key]);
        } else if (formData[key] !== null) {
          formDataToSend.append(key, formData[key]);
        }
      });

      const res = await fetch("http://10.181.231.100:8000/api/register/", {
        method: "POST",
        body: formDataToSend, // No Content-Type header needed for FormData
      });

      const data = await res.json();
      if (res.ok) {
        navigate('/verifyotp', {
          state: {
            student_id: formData.student_id || formData.student_id,
            email: formData.email
          }
        });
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
      <h2 style={styles.title}>Alumni Registration</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        {[
          "student_id",
          "full_name",
          "email",
          "phone_number",
          "department",
          "batch",
          "current_workplace",
          "district",
          "upazila",
          "password",
        ].map((field) => (
          <div key={field} style={styles.inputGroup}>
            <label style={styles.label}>
              {field.replace(/_/g, " ").toUpperCase()}
              {!["phone_number", "current_workplace"].includes(field) && " *"}
            </label>
            <input
              type={field === "password" ? "password" : "text"}
              name={field}
              placeholder={`Enter ${field.replace(/_/g, " ")}`}
              // value={formData[field]}
              onChange={handleChange}
              required={!["phone_number", "current_workplace"].includes(field)}
              style={{
                ...styles.input,
                border: message.includes("failed") ? "1px solid #f44336" : "1px solid #ddd"
              }}
            />
          </div>
        ))}

        {/* Image Upload Field */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>PROFILE IMAGE</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            style={{ display: "none" }}
            id="image-upload"
          />
          <label htmlFor="image-upload" style={styles.fileInputLabel}>
            Choose Image
          </label>
          {previewImage && (
            <div style={styles.imagePreviewContainer}>
              <img 
                src={previewImage} 
                alt="Preview" 
                style={styles.imagePreview}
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
    maxWidth: "600px",
    margin: "2rem auto",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#ffffff",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  title: {
    textAlign: "center",
    color: "#2c3e50",
    marginBottom: "1.5rem",
    fontSize: "1.8rem",
    fontWeight: "600"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem"
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem"
  },
  label: {
    fontSize: "0.9rem",
    color: "#555",
    fontWeight: "500"
  },
  input: {
    width: "100%",
    padding: "0.8rem",
    borderRadius: "4px",
    border: "1px solid #ddd",
    fontSize: "1rem",
    transition: "all 0.3s ease",
    boxSizing: "border-box",
  },
  fileInputLabel: {
    padding: "0.8rem",
    backgroundColor: "#f0f0f0",
    color: "#555",
    border: "1px dashed #999",
    borderRadius: "4px",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.3s ease",
    ":hover": {
      backgroundColor: "#e0e0e0"
    }
  },
  imagePreviewContainer: {
    marginTop: "0.5rem",
    textAlign: "center"
  },
  imagePreview: {
    maxWidth: "150px",
    maxHeight: "150px",
    borderRadius: "4px",
    border: "1px solid #ddd"
  },
  button: {
    padding: "0.8rem",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "1rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "1rem",
    ":hover": {
      backgroundColor: "#2980b9"
    }
  },
  buttonDisabled: {
    padding: "0.8rem",
    backgroundColor: "#bdc3c7",
    color: "#7f8c8d",
    border: "none",
    borderRadius: "4px",
    fontSize: "1rem",
    cursor: "not-allowed",
    marginTop: "1rem"
  },
  message: {
    marginTop: "1rem",
    padding: "0.8rem",
    borderRadius: "4px",
    textAlign: "center",
    fontWeight: "500",
    backgroundColor: "rgba(76, 175, 80, 0.1)"
  }
};