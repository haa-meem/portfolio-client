import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaExternalLinkAlt, FaGithub, FaInfo } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Projects = () => {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        fetch('/projects.json')
            .then((res) => res.json())
            .then((data) => setProjects(data));
    }, []);

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });

        const handleScroll = () => {
            AOS.refresh();
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

        return (
        <div id="projects">
            <h1 className="text-center font-bold text-5xl my-5">My Projects</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 m-3">
                {projects.map((project, index) => (
                    <div key={project.id} data-aos={`fade-${(index % 2 === 0) ? 'left' : 'right'}`} className="card w-11/12 bg-base-100 shadow-xl mx-auto">
                        <figure className="px-5 pt-5">
                            <div className="relative max-w-full h-72 overflow-hidden rounded-lg">
                                <div className="h-max w-full transition-transform duration-[2000ms] ease-linear transform translate-y-0 hover:-translate-y-[calc(100%-18rem)] rounded-lg">
                                    <img
                                        src={project.image}
                                        alt=""
                                        className="w-full object-cover object-top rounded-lg"
                                    />
                                </div>
                            </div>
                        </figure>
                        <div className="card-body items-center text-center">
                            <Link to={`/projects/${project.id}`} className="btn"><FaInfo></FaInfo>Details</Link>
                            <div className="card-actions">
                                <Link target="_blank" to={project.client}><button className="btn btn-outline btn-info btn-xs sm:btn-sm"><FaGithub></FaGithub>Client Side</button></Link>
                                <Link target="_blank" to={project.server}><button className="btn btn-outline btn-success btn-xs sm:btn-sm"><FaGithub></FaGithub>Server Side</button></Link>
                                <Link target="_blank" to={project.live}><button className="btn btn-outline btn-warning btn-xs sm:btn-sm"><FaExternalLinkAlt></FaExternalLinkAlt>Live Link</button></Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
