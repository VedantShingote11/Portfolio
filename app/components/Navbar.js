"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
    const textCycle = [
        "Vedant Shingote",
        "Turning problems into products",
        "One line of code at a time"
    ];

    const [index, setIndex] = useState(0);
    const [fade, setFade] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setFade(false);

            setTimeout(() => {
                setIndex((prev) => (prev + 1) % textCycle.length);

                setFade(true);
            }, 500);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex px-10 h-16 sticky top-0 bg-white/70 backdrop-blur-md z-50 items-center justify-between shadow-sm">

            <div className="text-xl font-semibold min-h-7">
                <span
                    className={`inline-block transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"
                        }`}
                >
                    {textCycle[index]}
                </span>
            </div>

            <div className="flex items-center gap-6">
                <Link href="/">
                    <button className="hover:text-purple-600 transition cursor-pointer">Home</button>
                </Link>

                <Link href="/Contact">
                    <button className="cursor-pointer px-4 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition">
                        Connect
                    </button>
                </Link>
            </div>
        </div>
    );
}
