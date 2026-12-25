import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const BeyondCode = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div id="beyond-code">
            <h1 className="text-center font-bold text-5xl my-5">Beyond the Code</h1>
            <div className="mx-3 p-5 rounded-3xl bg-base-300" data-aos="fade-up">
                <p className="text-lg mb-4">
                    My studies in Electrical and Computer Engineering at RUET shape how I approach software development. Engineering taught me to break problems into smaller parts, test ideas, and improve solutions step by step.
                </p>
                <ul className="list-disc ml-6 text-lg">
                    <li>Engineering-oriented problem solving when designing and debugging applications.</li>
                    <li>Practical learning through hands-on projects and real use cases.</li>
                    <li>Debugging and improving applications based on feedback and testing.</li>
                    <li>Continuous learning and adapting to new tools and technologies.</li>
                </ul>
            </div>
        </div>
    );
};

export default BeyondCode;