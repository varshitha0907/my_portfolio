import React from "react";
import "./Portfolio.css";
import image from "../assets/student.png";
import project1 from '../assets/project1.png';
import project2 from '../assets/project2.png';
import project3 from '../assets/project3.png';
function Portfolio() {
  return (
    <>
      <div className="heading">
        <h1>Portfolio</h1>
      </div>
      <div className="introduction">
        <h1>Introduction</h1>
        <p>
          Hi, I'm Varshitha, a B.Tech AIML graduate and aspiring Frontend
          Developer. I enjoy creating responsive and user-friendly websites
          using HTML, CSS, JavaScript and Bootstrap. I am passionate about
          learning new technologies and building creative web experiences.
        </p>
        <img src={image} alt="" />
      </div>
      <div className="Education">
        <h1>Education</h1>
        <div className="btech">
          <h2>Btech</h2>
          <p>AIML-Avanthi Institute of Engineering and Technology</p>
          <p>CGPA: 8.23 | 2026</p>
        </div>
        <div className="intermediate">
          <h2>Intermediate</h2>
          <p>MPC-Gowthami Junior College</p>
          <p>Percentage: 94% | 2022</p>
        </div>
        <div className="ssc">
          <h2>SSC</h2>
          <p>Navya Jyothi Model High School</p>
          <p>GPA: 10 | 2020</p>
        </div>
        <div className="skills">
          <h1>Technical Skills</h1>
          <div className="html">
            <img
              src="https://th.bing.com/th/id/OIP.zc01MPNvzMSf9aOq4sNOFAHaHa?w=184&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
              alt=""
            />
            <h1>HTML5</h1>
          </div>
          <div className="css">
            <img
              src="https://th.bing.com/th/id/OIP.OKxa5pUz8liY78zSRbsIegHaHa?w=215&h=215&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
              alt=""
            />
            <h1>CSS3</h1>
          </div>
          <div className="js">
            <img
              src="https://th.bing.com/th/id/OIP.DEt_TbohHcb6KhpldP6vMwHaEK?w=323&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
              alt=""
            />
            <h1>JavaScript</h1>
          </div>
          <div className="boot">
            <img
              src="https://th.bing.com/th/id/OIP.pRo1RMlGAA43xa0AReBR1QHaHa?w=169&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
              alt=""
            />
            <h1>Bootstrap</h1>
          </div>
        </div>
        <div className="projects">
          <h1>My Projects</h1>
          <div className="pro1">
            <img src={project1} alt="" />
              <h2>Smart Hospital Token System</h2>
    <p>
      A web-based application designed to manage hospital
      queues and patient tokens. It helps reduce waiting
      time by organizing patient appointments and managing
      department-wise queues.
    </p>
    <h3>Technologies: HTML, CSS, JavaScript</h3>
          </div>
          <div className="pro2">
            <img src={project2} alt="" />
             <h2>AI Resume Analyzer</h2>
    <p>
      An AI-based platform that analyzes resumes, provides
      ATS scores, extracts skills, identifies missing skills,
      and suggests suitable career opportunities.
    </p>
    <h3>Technologies: Python, Machine Learning</h3>
    <a href="https://ai-resume-analyzer-zrmc.onrender.com/"
       target="_blank">
      Live Demo
    </a>
          </div>
          <div className="pro3">
            <img src={project3} alt="" />
            <h2>Food Rescue - Food Donation Management System</h2>
    <p>
      A web application that connects food donors with
      people in need. Donors can share surplus food details,
      while needy people can find available food and contact
      donors to reduce food wastage.
    </p>
    <h3>Technologies: HTML, CSS, JavaScript</h3>
           
          </div>
        </div>
        <div className="footer">
          <p>
            <a href="https://www.linkedin.com/in/varshitha-reddy-83a154368/">
              LinkedIn
            </a>
          </p>
          <p>
            <a href="https://github.com/varshitha0907/">GitHub</a>
          </p>
          <p>
            <a href="varshithanakka09@gmail.com">Email</a>
          </p>

          <p>&copy;2026 Varshitha | All Rights Reserved</p>
        </div>
      </div>
    </>
  );
}

export default Portfolio;
