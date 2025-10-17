import React, { useState } from "react";
import "./About.css";

const teamMembers = [
  {
    id: 1,
    name: "MD. ARMAN ALI",
    role: "Principal Consultant",
    img: "./src/images/Arman1.jpg",
    skills: ["Financial Strategy", "Tax Compliance", "Client Management"],
    bio: "Seng brings over a decade of experience guiding clients through complex financial challenges with precision and clarity.",
  },
  {
    id: 2,
    name: "SARASWATA CHATTERJEE",
    role: "Principal Consultant",
    img: "./src/images/Saraswata.jpg",
    skills: ["Accounting", "Payroll Management", "Budget Forecasting"],
    bio: "Luan specializes in optimizing accounting systems and empowering teams to make data-informed financial decisions.",
  },
  {
    id: 3,
    name: "ARIJIT DEB",
    role: "Principal Consultant",
    img: "./src/images/Arijit.jpg",
    skills: ["Auditing", "Business Consulting", "Financial Analysis"],
    bio: "Nunc works closely with businesses to unlock insights from data, ensuring growth built on sustainable financial practices.",
  },
];

const About = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="about-container">
      <section className="about-hero">
        <h1>
          Empower <span>excellence.</span>
        </h1>
        <p>
          We help businesses achieve clarity and confidence in their financial
          journeys through insight, innovation, and integrity.
        </p>
      </section>

      <section className="team-section">
        <h2>Our Team</h2>
        <div className="team-grid">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className={`team-card ${
                selected === member.id ? "active" : ""
              }`}
              onClick={() =>
                setSelected(selected === member.id ? null : member.id)
              }
            >
              <div className="image-wrapper">
                <img
                  src={member.img}
                  alt={member.name}
                  className={selected === member.id ? "colored" : "bw"}
                />
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>

        {selected && (
          <div className="info-card">
            <h3>{teamMembers[selected - 1].name}</h3>
            <p className="role">{teamMembers[selected - 1].role}</p>
            <p className="bio">{teamMembers[selected - 1].bio}</p>
            <div className="skills">
              {teamMembers[selected - 1].skills.map((skill, i) => (
                <span key={i} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      <footer>© Refuge Accounting — Built on Precision & Trust</footer>
    </div>
  );
};

export default About;
