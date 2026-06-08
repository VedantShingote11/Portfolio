import React from "react";
import Image from "next/image";

const Contact = () => {
    return (
        <div className="min-w-[40vw] h-full mx-auto bg-white/70 backdrop-blur-lg border border-gray-200 p-8 rounded-2xl shadow-md">

            <h2 className="text-3xl font-semibold text-gray-900 mb-6 text-center">
                Get In Touch
            </h2>

            <div className="space-y-5 text-gray-800">

                <a
                    href="mailto:vedantshingote11@gmail.com"
                    className="flex items-center gap-3 hover:text-purple-600 transition group"
                >
                    <Image src={'/assets/gmail.png'} width={20} height={20} alt="Email"/>
                    <span className="relative font-medium">
                        Email: vedantshingote11@gmail.com
                        <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
                    </span>
                </a>

                <a
                    href="https://www.linkedin.com/in/vedant-shingote-1827802a8/"
                    target="_blank"
                    className="flex items-center gap-3 hover:text-purple-600 transition group"
                >
                    <Image src={'/assets/linkdin.png'} width={20} height={20} alt="linkdin"/>
                    <span className="relative font-medium">
                        LinkedIn: vedant-shingote
                        <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
                    </span>
                </a>

                <a
                    href="https://github.com/VedantShingote11"
                    target="_blank"
                    className="flex items-center gap-3 hover:text-purple-600 transition group"
                >
                    <Image src={'/assets/github.png'} width={20} height={20} className="invert brightness-200" alt="github"/>
                    <span className="relative font-medium">
                        GitHub: VedantShingote11
                        <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
                    </span>
                </a>
            </div>
        </div>
    );
};

export default Contact;
