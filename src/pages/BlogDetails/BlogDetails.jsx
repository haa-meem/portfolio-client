import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const BlogDetails = () => {
    const { slug } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        let active = true;
        setLoading(true);
        setError(null);
        setNotFound(false);
        setBlog(null);

        fetch('/blogs.json')
            .then((res) => {
                if (!res.ok) throw new Error('Failed to load blog data');
                return res.json();
            })
            .then((data) => {
                if (!active) return;
                const found = (data || []).find(
                    (b) => String(b.slug) === String(slug) || String(b.id) === String(slug)
                );
                if (!found) {
                    setNotFound(true);
                } else {
                    setBlog(found);
                }
                setLoading(false);
            })
            .catch((err) => {
                if (!active) return;
                setError(err.message || 'Failed to load article');
                setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [slug]);

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    if (loading) {
        return <div className="text-center py-10">Loading...</div>;
    }

    if (error) {
        return (
            <div className="mx-3 my-5">
                <Link to="/" className="btn btn-outline btn-sm mb-4">Back to Home</Link>
                <p className="text-lg text-red-600">{error}</p>
            </div>
        );
    }

    if (notFound || !blog) {
        return (
            <div className="mx-3 my-5">
                <Link to="/" className="btn btn-outline btn-sm mb-4">Back to Home</Link>
                <p className="text-lg">Article not found.</p>
            </div>
        );
    }

    return (
        <div className="mx-3 my-5">
            <Link to="/" className="btn btn-outline btn-sm mb-4">Back to Home</Link>
            <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
            <p className="text-sm text-gray-500 mb-4">{blog.date}</p>
            {blog.content.map((p, i) => (
                <p key={i} className="text-lg mb-3">{p}</p>
            ))}
        </div>
    );
};

export default BlogDetails;