import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const AboutMe = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
        });
    }, []);

    return (
        <div id="about">
            <h1 className="text-center font-bold text-5xl mb-3">About Me</h1>
            <div data-aos="fade-up" className="mx-3 p-5 rounded-3xl bg-base-300">
                <h1 className="font-bold mb-3 mx-3">
                    <span className="text-2xl">Hi, I&apos;m</span>
                    <br />
                    <span className="text-4xl text-amber-500">Haa-meem Al Hamra</span>
                </h1>
                <p className="mx-3 text-lg">
                    I am a passionate and dedicated individual with a strong interest in technology and software development. With a background in full-stack development, I have honed my skills in the MERN (MongoDB, Express.js, React.js, Node.js) stack. I thrive on learning new technologies and staying up-to-date with industry trends. I enjoy working on challenging projects that require problem-solving and creative thinking. My goal is to create efficient and user-friendly applications that provide value to users. Alongside technical expertise, I value collaboration, communication, and teamwork. I am constantly seeking opportunities to grow both professionally and personally, always eager to take on new challenges and expand my knowledge base.
                </p>
                <p className="mx-3 text-lg mt-3">
                    I started learning web development in 2023, beginning with HTML, CSS and JavaScript fundamentals and moving into React and backend development with Node.js, Express.js and MongoDB. I enjoy building full-stack web applications such as recipe, toy store and language camp platforms, and I keep learning by building, debugging and improving real projects.
                </p>
            </div>
        </div>
    );
};

export default AboutMe;
