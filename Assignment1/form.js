import profileImg from "./assets/profile.png"; 

export default function ProfilePageInternal() {
  const internalStyles = `
    .page-container { 
      min-height:100vh; background:#f3f4f6; display:flex; align-items:center;
      justify-content:center; padding:24px; 
    }
    .profile-card { 
      max-width:400px; width:100%; background:#fff; border-radius:16px;
      box-shadow:0 4px 12px rgba(19, 100, 155, 0.15); padding:24px; text-align:center; 
    }
    .profile-card img { 
      width:110px; height:110px; border-radius:50%; border:4px solid #187efcff;
      box-shadow:0 2px 8px rgba(117, 57, 214, 0.15); 
    }
    .profile-card h2 { margin-top:16px; color:#187efcff; }
    .profile-card p { color:black; margin:4px 0; }

    .contact-info { text-align:left; margin-top:16px; font-size:14px; color:#334155; }
    .contact-info p { margin:6px 0; }

    .about-me { margin-top:20px; text-align:left; }
    .about-me h3 { margin-bottom:6px; font-size:16px; color:#1e293b; }
    .about-me p { font-size:14px; color:#black; }

    .skills { margin-top:20px; text-align:left; }
    .skills h3 { margin-bottom:6px; font-size:16px; color:#1e293b; }
    .skill-badge { display:inline-block; background:#e2e8f0; color:#1e293b; 
      padding:4px 10px; border-radius:12px; margin:4px; font-size:13px; }

    .projects { margin-top:20px; text-align:left; }
    .projects h3 { margin-bottom:6px; font-size:16px; color:black; }
    .projects ul { padding-left:20px; }
    .projects li { font-size:14px; color:black; margin-bottom:4px; }

    .social-links { margin-top:20px; text-align:center; }
    .social-links a { margin:0 10px; color:#3b82f6; text-decoration:none; font-weight:500; }
    .social-links a:hover { text-decoration:underline; }

    .message-btn { 
      margin-top:20px; width:100%; padding:10px; background:#3b82f6; color:#fff;
      border:none; border-radius:12px; cursor:pointer; transition:background .3s; 
    }
    .message-btn:hover { background:#2563eb; }
  `;

  return (
    <div className="page-container">
      <style>{internalStyles}</style>
      <div className="profile-card">
        <img src={profileImg} alt="Profile" />
        <h2>Shubhada Katkar</h2>
        <p>Software Engineer</p>

        <div className="contact-info">
          <p>Email: katkarshubhada0@gmail.com</p>
          <p>Phone: +91 9284244788</p>
          <p>Location: Maharashtra</p>
          <p>College: DY Patil College of Engineering and Technology</p>
        </div>

        {/* About Me */}
        <div className="about-me">
          <h3>About Me</h3>
          <p>
            I am a passionate software engineer who loves building web and mobile
            applications. My goal is to solve real-world problems with clean and 
            efficient code.
          </p>
        </div>

        {/* Skills */}
        <div className="skills">
          <h3>Skills</h3>
          <span className="skill-badge">Java</span>
          <span className="skill-badge">C++</span>
          <span className="skill-badge">React</span>
          <span className="skill-badge">Python</span>
          <span className="skill-badge">SQL</span>
        </div>

        {/* Projects */}
        <div className="projects">
          <h3>Projects</h3>
          <ul>
            <li>Tourism App</li>
            <li>Cooking Website</li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>

        {/* Button */}
        <button className="message-btn">Message</button>
      </div>
    </div>
  );
}