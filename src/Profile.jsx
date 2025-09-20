import React, { useEffect, useRef } from 'react';
import Navbar from './components/navbar';
import './Profile.css';

const Profile = () => {
    const sections = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        sections.current.forEach(section => {
            if (section) {
                observer.observe(section);
            }
        });

        return () => {
            sections.current.forEach(section => {
                if (section) {
                    observer.unobserve(section);
                }
            });
        };
    }, []);

    const addToRefs = (el) => {
        if (el && !sections.current.includes(el)) {
            sections.current.push(el);
        }
    };
 
    return (
        <div>
            <Navbar />

            <div className="container">
                <div className="main fade-in" ref={addToRefs}>
                    <div className="other">
                        <img src="\linkdin photo.jpg" alt="Programmer" />
                    </div>
                    <div className="section">
                        <h1>Hello, I'm Sanju Kandel</h1>
                        <h4> A passionate Frontend Developer & AI Engineer</h4>
                        <a href="#about" className="btn">About Me</a>
                    </div>
                    
                </div>

                <div id="about" className="about fade-in" ref={addToRefs}>
                    <h2>About Me</h2>
                    <div className="about-content">
                        <img src="/ai.jpeg" alt="AI" />
                        <div className="about-text">
                            <p>
                              Hello, I’m Sanju Kandel, a passionate Frontend Developer with skills in HTML, CSS, JavaScript, React, and Python. I enjoy turning ideas into reality by designing and developing responsive, user-centered web applications. With a strong interest in UI/UX design and interactive experiences, I focus on creating solutions that are both functional and visually engaging.
                              Alongside frontend development, I’m expanding my knowledge in AI and machine learning, aiming to blend modern web technologies with intelligent systems in the future. My goal is to grow as a developer while contributing to projects that make a real-world impact.
                                </p>
                        </div>
                    </div>
                </div>

                <div id="skills" className="skills fade-in" ref={addToRefs}>
                    <h2>Skills</h2>
                    <div className="skill-cards">
                        <div className="skill-card">
                            <i className="fab fa-react"></i>
                            <h3>React</h3>
                        </div>
                        
                        <div className="skill-card">
                            <i className="fab fa-python"></i>
                            <h3>Python</h3>
                        </div>
                        <div className="skill-card">
                            <i className="fab fa-js-square"></i>
                            <h3>JavaScript</h3>
                        </div>
                        <div className="skill-card">
                            <i className="fab fa-html5"></i>
                            <h3>HTML5</h3>
                        </div>
                        <div className="skill-card">
                            <i className="fab fa-css3-alt"></i>
                            <h3>CSS3</h3>
                        </div>
                         <div className="skill-card">
                            <i className="fab fa-git-alt"></i>
                            <h3>Git</h3>
                        </div>
                    </div>
                </div>

                <div id="projects" className="projects fade-in" ref={addToRefs}>
                    <h2>Projects</h2>
                    <div className="project-cards">
                        <div className="project-card">
                            <img src="/public/kuruwa.png" alt="Project 1" />
                            <div className="project-info">
                                <h3>Project Kuruwa</h3>
                                <p>This is the project made from django, html, css and js. This was a group project. The features of this project are :  user can book caretaker based on hours or days.</p>
                                <a href="https://github.com/Sanju-051116/kuruwa-final-code-" className="btn">Code</a>
                            </div>
                        </div>
                       
                        <div className="project-card">
                            <img src="/public/prog.png" alt="Project 2" />
                            <div className="project-info">
                                <h3>Project Mother</h3>
                                <p>This is the project created using React js. The project is specially dedicated to the Pregnant mother. Womens can talk with Ai, tracks their diet and get suggestion from Ai regarding Pregnancy.</p>
                                <a href="https://github.com/AbhinavPudasaini/mother-hood" className="btn">Code</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="contact" className="contact fade-in" ref={addToRefs}>
                    <h2>Contact Me</h2>
                    <div className="contact-info">
                        <p>Email: sanzu.kandel07@gmail.com </p>
                        <p>Phone: +977 9876543210</p>
                        <p>LinkedIn: <a href="https://www.linkedin.com/in/sanzukandel/" target="_blank" >LinkedIn</a></p>
                        <p>GitHub: <a href="https://github.com/Sanju-051116" target="_blank">GitHub</a></p>
                       
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;
