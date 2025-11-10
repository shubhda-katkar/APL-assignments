import React from "react";

function App() {
  return (
    <div>
      <style>
        {`
          .card {
            width: 350px;
            margin: 50px auto;
            background: linear-gradient(135deg, #6a11cb, #2575fc);
            padding: 25px;
            border-radius: 25px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.3);
            color: white;
            text-align: center;
            font-family: 'Poppins', sans-serif;
          }

          .avatar {
            width: 130px;
            height: 130px;
            border-radius: 50%;
            object-fit: cover;
            border: 5px solid rgba(255,255,255,0.7);
          }

          .name {
            font-size: 28px;
            font-weight: 700;
            margin-top: 15px;
          }

          .profession {
            font-size: 16px;
            opacity: 0.9;
            margin-bottom: 20px;
          }

          .info {
            text-align: left;
            font-size: 16px;
            margin-top: 15px;
            line-height: 1.7;
          }

          .label {
            font-weight: 600;
          }

          .social-btns {
            margin-top: 20px;
          }

          .social-btns button {
            margin: 5px;
            padding: 10px 16px;
            border: none;
            border-radius: 20px;
            cursor: pointer;
            background: rgba(255,255,255,0.8);
            color: #333;
            font-weight: 600;
            transition: 0.3s;
          }

          .social-btns button:hover {
            background: white;
            transform: scale(1.05);
          }
        `}
      </style>

      <div className="card">
        <img
          src="https://via.placeholder.com/130"
          className="avatar"
          alt="profile"
        />

        <div className="name">John Doe</div>
        <div className="profession">Full Stack Developer</div>

        <div className="info">
          <div><span className="label">Email:</span> johndoe@gmail.com</div>
          <div><span className="label">Phone:</span> +1 9876543210</div>
          <div><span className="label">Location:</span> New York, USA</div>
          <div><span className="label">Skills:</span> React, Node.js, MongoDB</div>
        </div>

        <div className="social-btns">
          <button>LinkedIn</button>
          <button>GitHub</button>
          <button>Portfolio</button>
        </div>
      </div>
    </div>
  );
}

export default App;
