import React from 'react';

const Footer = () => {
    return (
        <section
            className="c-space pt-2 pb-3 border-t border-black-300 flex justify-between items-center flex-wrap gap-5">

            <div className="text-white-500 flex-gap-2">
                <p>Terms & conditions</p>
                <p>|</p>
                <p>Privacy Policy</p>
            </div>

            <div className="flex gap-3">
                {/* GitHub Icon */}
                <a href="https://github.com/Anujkumar108" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <img src="/assets/github.svg" alt="github" className="w-1/2 h-1/2" />
                </a>

                {/* X Icon */}
                <a href="https://x.com/mayankth108" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <img src="/assets/x.svg" alt="x-twitter" className="w-1/2 h-1/2" />
                </a>

                {/* LinkedIn Icon */}
                <a href="https://www.linkedin.com/in/anujkumar108/" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <img src="/assets/linkedin.svg" alt="linkedin" className="w-1/2 h-1/2" />
                </a>
            </div>

            <p className="text-white-500">©2025 Anuj. All rights reserved.</p>
        </section>
    );
};

export default Footer;
