import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Blog = () => {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        fetch('/blogs.json')
            .then((res) => res.json())
            .then((data) => setBlogs(data));
    }, []);

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div id="blog">
            <h1 className="text-center font-bold text-5xl my-5">Blog</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-3 mb-3">
                {blogs.map((blog) => (
                    <div key={blog.id} className="card bg-base-100 shadow-xl" data-aos="fade-up">
                        <div className="card-body">
                            <h2 className="card-title">{blog.title}</h2>
                            <p className="text-sm text-gray-500">{blog.date}</p>
                            <p>{blog.excerpt}</p>
                            <div className="card-actions justify-end">
                                <Link to={`/blog/${blog.slug || blog.id}`} className="btn btn-outline btn-primary btn-sm">Read More</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Blog;