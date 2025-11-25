import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>
                    Made with <span className="heart">🖤</span> by{' '}
                    <a
                        href="https://www.linkedin.com/in/sahil-thorve09/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-link"
                    >
                        Sahil Thorve
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
