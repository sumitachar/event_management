import React from 'react';
import company_logo from '../../Assets/logo1.png';

const Footer = () => {
    return (
        <footer className="w-full p-4 py-6 lg:py-8 bg-zinc-900 text-white text-center mt-10">
            <div className="max-w-7xl mx-auto">
                {/* Logo Section */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
                    <a href="/" className="flex justify-center items-center mb-4 md:mb-0">
                        <img
                            src={company_logo}
                            className="h-16 lg:h-20 me-3"
                            alt="Samsidhhi Logo"
                        />
                        <span className="text-2xl lg:text-3xl font-semibold whitespace-nowrap text-yellow-500">
                            SAMSIDHHI
                        </span>
                    </a>
                </div>
                {/* Links Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {/* Resources */}
                    <div>
                        <h2 className="mb-4 text-sm lg:text-base font-semibold uppercase text-gray-300">
                            Resources
                        </h2>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="https://tailwindcss.com/"
                                    className="text-gray-400 hover:text-yellow-500 transition"
                                >
                                    Tailwind CSS
                                </a>
                            </li>
                        </ul>
                    </div>
                    {/* Follow Us */}
                    <div>
                        <h2 className="mb-4 text-sm lg:text-base font-semibold uppercase text-gray-300">
                            Follow Us
                        </h2>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="https://github.com/sumitachar"
                                    className="text-gray-400 hover:text-yellow-500 transition"
                                >
                                    GitHub
                                </a>
                            </li>
                        </ul>
                    </div>
                    {/* Legal */}
                    <div>
                        <h2 className="mb-4 text-sm lg:text-base font-semibold uppercase text-gray-300">
                            Legal
                        </h2>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-400 hover:text-yellow-500 transition"
                                >
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-400 hover:text-yellow-500 transition"
                                >
                                    Terms & Conditions
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                {/* Social Icons Section */}
                <hr className="my-6 border-gray-700" />
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center space-y-4 lg:space-y-0">
                    {/* Footer Note */}
                    <span className="text-sm lg:text-base text-gray-500">
                        © 2024{' '}
                        <a
                            href="/"
                            className="text-yellow-500 hover:text-yellow-400"
                        >
                            Samsidhhi™
                        </a>. All Rights Reserved.
                    </span>
                    {/* Social Media Links */}
                    <div className="flex justify-center items-center space-x-5">
                        <a
                            href="#"
                            className="text-gray-400 hover:text-yellow-500 transition"
                            aria-label="Facebook page"
                        >
                            <svg
                                className="w-4 lg:w-5"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 8 19"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M6.135 3H8V0H6.135a4.147 4.147 0 0 0-4.142 4.142V6H0v3h2v9.938h3V9h2.021l.592-3H5V3.591A.6.6 0 0 1 5.592 3h.543Z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </a>
                        <a
                            href="#"
                            className="text-gray-400 hover:text-yellow-500 transition"
                            aria-label="Twitter page"
                        >
                            <svg
                                className="w-4 lg:w-5"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 20 17"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M20 1.892a8.178 8.178 0 0 1-2.355.635 4.074 4.074 0 0 0 1.8-2.235 8.344 8.344 0 0 1-2.605.98A4.13 4.13 0 0 0 13.85 0a4.068 4.068 0 0 0-4.1 4.038 4 4 0 0 0 .105.919A11.705 11.705 0 0 1 1.4.734a4.006 4.006 0 0 0 1.268 5.392 4.165 4.165 0 0 1-1.859-.5v.05A4.057 4.057 0 0 0 4.1 9.635a4.19 4.19 0 0 1-1.856.07 4.108 4.108 0 0 0 3.831 2.807A8.36 8.36 0 0 1 0 14.184 11.732 11.732 0 0 0 6.291 16 11.502 11.502 0 0 0 17.964 4.5c0-.177 0-.35-.012-.523A8.143 8.143 0 0 0 20 1.892Z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </a>
                        <a
                            href="tel:8348580207"
                            className="text-gray-400 hover:text-yellow-500 transition"
                            aria-label="Call us"
                        >
                            📞 8348580207
                        </a>
                        <a
                            href="mailto:sumitachar1997@gmail.com"
                            className="text-gray-400 hover:text-yellow-500 transition"
                            aria-label="Email us"
                        >
                            📧 sumitachar1997@gmail.com
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
