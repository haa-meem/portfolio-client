import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ProjectDetails = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);

    useEffect(() => {
        fetch('/projects.json')
            .then((res) => res.json())
            .then((data) => setProject(data.find((p) => String(p.id) === String(id))));
    }, [id]);

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    if (!project) {
        return <div className="text-center py-10">Loading...</div>;
    }

    return (
        <div className="mx-3 my-5">
            <Link to="/" className="btn btn-outline btn-sm mb-4">Back to Home</Link>
            <h1 className="text-center font-bold text-4xl mb-4">{project.name}</h1>
            <div className="flex justify-center mb-4">
                <img src={`/${project.image}`} alt={project.name} className="max-w-full rounded-lg shadow-xl" />
            </div>
            <div className="bg-base-300 rounded-3xl p-5 mb-4">
                <h2 className="text-2xl font-bold mb-2">Overview</h2>
                <p className="text-lg mb-3">{project.overview}</p>
                <h2 className="text-2xl font-bold mb-2">Purpose</h2>
                <p className="text-lg mb-3">{project.purpose}</p>

                <h2 className="text-2xl font-bold mb-2">Technologies Used</h2>
                <ul className="list-disc ml-6 mb-3">
                    {project.technologies.map((t, i) => <li key={i}>{t}</li>)}
                </ul>

                <h2 className="text-2xl font-bold mb-2">Important Features</h2>
                <ul className="list-disc ml-6 mb-3">
                    {project.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>

                <h2 className="text-2xl font-bold mb-2">Development Challenges</h2>
                <ul className="list-disc ml-6 mb-3">
                    {project.challenges.map((c, i) => <li key={i}>{c}</li>)}
                </ul>

                <h2 className="text-2xl font-bold mb-2">Potential Improvements</h2>
                <ul className="list-disc ml-6 mb-3">
                    {project.improvements.map((im, i) => <li key={i}>{im}</li>)}
                </ul>

                <div className="card-actions justify-center mt-4">
                    <a target="_blank" rel="noreferrer" href={project.client} className="btn btn-outline btn-info btn-sm"><FaGithub />Client Side</a>
                    <a target="_blank" rel="noreferrer" href={project.server} className="btn btn-outline btn-success btn-sm"><FaGithub />Server Side</a>
                    <a target="_blank" rel="noreferrer" href={project.live} className="btn btn-outline btn-warning btn-sm"><FaExternalLinkAlt />Live Link</a>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetails;