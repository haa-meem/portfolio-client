const Footer = () => {
    return (
        <footer className="mt-3">
            <div className="footer p-10 bg-gray-600 text-neutral-content">
                <div>
                    <img src="/h.png" className="w-14" alt="" />
                    <p>
                        <strong>Haa-meem Al Hamra</strong>
                        <br />
                        <small>Providing full stack development since 2023</small>
                    </p>
                </div>
                <div>
                    <span className="footer-title">Contact</span>
                    <p>Phone: +8801631749688</p>
                    <p>Email: haameemalhamra@gmail.com</p>
                </div>
                <div>
                    <span className="footer-title">Address</span>
                    <p>Talaimari, Motihar Thana</p>
                    <p>State: Rajshahi</p>
                    <p>Postal Code: 6204</p>
                    <p>Country: Bangladesh</p>
                </div>
                <div>
                    <span className="footer-title">Navigation</span>
                    <a href="#banner" className="link link-hover">Home</a>
                    <a href="#about" className="link link-hover">About Me</a>
                    <a href="#projects" className="link link-hover">Projects</a>
                    <a href="#skills" className="link link-hover">Skills</a>
                    <a href="#education" className="link link-hover">Education</a>
                    <a href="#beyond-code" className="link link-hover">Beyond Code</a>
                    <a href="#blog" className="link link-hover">Blog</a>
                    <a href="#contact" className="link link-hover">Contact Me</a>
                </div>
                <div>
                    <span className="footer-title">Social</span>
                    <div className="grid grid-flow-col gap-4">
                        <a href="https://github.com/haa-meem" target="_blank" rel="noreferrer"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg></a>
                        <a href="https://www.linkedin.com/in/haameem-al-hamra/" target="_blank" rel="noreferrer"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path></svg></a>
                        <a href="https://www.facebook.com/AlHamraHaa.meem/" target="_blank" rel="noreferrer"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path></svg></a>
                    </div>
                </div>
            </div>
            <div className="footer footer-center p-4 bg-base-300 text-base-content">
                <div>
                    <p>Copyright © 2023 - All rights reserved by Haa-meem Al Hamra</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;