import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import introVideo from '../../../assets/Intro.mp4';

const VideoResume = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div id="video-resume">
            <h1 className="text-center font-bold text-5xl my-5">Video Resume</h1>
            <div className="mx-3 p-5 rounded-3xl bg-base-300" data-aos="fade-up">
                <p className="text-lg mb-4 text-center">
                    A short video introduction about me and my work.
                </p>
                <div className="flex justify-center">
                    <video
                        src={introVideo}
                        controls
                        preload="metadata"
                        className="w-full max-w-3xl rounded-lg shadow-xl"
                    >
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>
        </div>
    );
};

export default VideoResume;
