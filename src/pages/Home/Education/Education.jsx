import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Education = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div id="education">
            <h1 className="text-center font-bold text-5xl my-5">Education</h1>
            <div className="mx-3 p-5 rounded-3xl bg-base-300" data-aos="fade-up">
                <h2 className="text-2xl font-bold text-amber-500 mb-2">Rajshahi University of Engineering & Technology (RUET)</h2>
                <p className="text-lg mb-1">B.Sc. in Electrical and Computer Engineering</p>
                <p className="text-lg mb-1">Status: Undergraduate Student</p>
                <p className="text-lg">Session: 2020–2021</p>
            </div>
        </div>
    );
};

export default Education;