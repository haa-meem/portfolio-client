import { useEffect } from "react";
import { FaPaperPlane } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const ContactMe = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const message = form.message.value;
        const subject = encodeURIComponent(`Portfolio contact from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:haameemalhamra@gmail.com?subject=${subject}&body=${body}`;
    };

    return (
        <div id="contact" className="px-24 mt-5 pb-5">
            <h2 className="text-5xl font-bold text-center">Contact Me!</h2>
            <div className="text-center mb-4 text-lg">
                <p>Email: haameemalhamra@gmail.com</p>
                <p>Phone: +8801631749688</p>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="mb-5">
                    <div className="form-control w-full" data-aos="fade-up">
                        <label className="label">
                            <span className="label-text text-lg">Name</span>
                        </label>
                        <label className="input-group">
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                required
                                className="input input-bordered rounded w-full"
                                data-aos="fade-up"
                            />
                        </label>
                    </div>
                </div>
                <div className="mb-5">
                    <div className="form-control w-full" data-aos="fade-up">
                        <label className="label">
                            <span className="label-text text-lg">Email</span>
                        </label>
                        <label className="input-group">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                required
                                className="input input-bordered rounded w-full"
                                data-aos="fade-up"
                            />
                        </label>
                    </div>
                </div>
                <div className="mb-5">
                    <div className="form-control w-full" data-aos="fade-up">
                        <label className="label">
                            <span className="label-text text-lg">Message</span>
                        </label>
                        <label className="input-group">
                            <textarea
                                type="text"
                                name="message"
                                placeholder="Message"
                                required
                                className="input input-bordered rounded w-full py-3"
                                rows={6}
                                data-aos="fade-up"
                            ></textarea>
                        </label>
                    </div>
                </div>
                <button className="btn btn-outline btn-warning btn-xs sm:btn-md" data-aos="fade-left">
                    <FaPaperPlane /> Send
                </button>
            </form>
        </div>
    );
};

export default ContactMe;
