import React from 'react'
import ProfileCard from './Effect/ProfileCard'
import profiilepic from '../assets/sachin.png'
import { FaReact } from "react-icons/fa6";
import { IoLogoNodejs } from "react-icons/io5";
import Tailwind from '../assets/tailwindcss.svg'
import rest from '../assets/rest.png'
import Lightfall from './Effect/Lightfall';
import { FaFileDownload } from "react-icons/fa";
import resume from '../assets/Sachin_Saxena_Frontend_Developer_Resume.pdf'
import Footer from './Footer';
import PageTitle from './PageTitle';

const LIGHT_COLORS = ['#A6C8FF', '#5227FF', '#FF9FFC'];
const CONTACT_URL = '/contact'; // change to match your route

const CARDS = [
    { title: 'React.js & Next.js', note: 'Building dynamic UIs', color: 'text-[#61DAFB]', icon: <FaReact className='text-[#61DAFB]' size={22} /> },
    { title: 'Node.js', note: 'Server-side logic', color: 'text-green-500', icon: <IoLogoNodejs className='text-green-500' size={22} /> },
    { title: 'Tailwind CSS', note: 'Styling & design', color: 'text-[#38BDF8]', icon: <img src={Tailwind} alt="" className='w-6 h-6' /> },
    { title: 'REST API', note: 'Data integration', color: 'text-blue-400', icon: <img src={rest} alt="" className='w-6 h-6 object-cover' /> },
];

function AboutMe() {
    return (
        <>
            <PageTitle title="About" />
            <div className='relative min-h-screen w-full overflow-hidden text-left'>
                <div className="absolute inset-0 opacity-60">
                    <Lightfall colors={LIGHT_COLORS} backgroundColor="#0A29FF" />
                </div>

                <div className='relative z-10 flex flex-col items-center min-h-screen px-5 sm:px-8 md:px-16 py-24 md:py-16 gap-10 mt-12'>
                    <div className='w-full max-w-6xl'>
                        <p className='bg-linear-to-r from-purple-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent text-sm'>&#8212; GET TO KNOW ME</p>
                        <h1 className='text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-white via-fuchsia-300 to-pink-500 drop-shadow-[0_0_20px_rgba(236,72,153,0.35)]'>
                            About me
                        </h1>
                    </div>

                    <div className='flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-12 w-full max-w-6xl'>
                        <div className='w-fit max-w-full shrink-0'>
                            <ProfileCard
                                name="Sachin Saxena"
                                title="Full Stack Developer"
                                handle="sachincodes"
                                avatarUrl={profiilepic}
                                showUserInfo={false}
                                enableTilt={true}
                                enableMobileTilt={false}
                                behindGlowColor="rgba(125, 190, 255, 0.67)"
                                iconUrl="/assets/demo/iconpattern.png"
                                behindGlowEnabled
                                innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
                            />
                        </div>

                        <div className='w-full max-w-2xl rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.3)] px-6 py-6 sm:px-8 sm:py-8'>
                            <p className='text-gray-200 text-base sm:text-lg leading-8 tracking-wide'>
                                Hi, I'm Sachin, a full-stack developer building modern, scalable web applications
                                with <span className="text-sky-400 font-semibold">React</span>,{" "}
                                <span className="text-white font-semibold">Next.js</span>,{" "}
                                <span className="text-green-400 font-semibold">Node.js</span> and{" "}
                                <span className="text-green-500 font-semibold">MongoDB</span>.
                                <br /><br />
                                I enjoy crafting responsive interfaces with Tailwind CSS, Bootstrap and
                                Material UI, with a focus on clean code and performance.
                            </p>

                            <div className='grid grid-cols-1 min-[420px]:grid-cols-2 gap-4 mt-6'>
                                {CARDS.map((card) => (
                                    <div key={card.title} className='flex flex-col items-start gap-2 rounded-xl border border-white/10 bg-black/30 px-5 py-4 hover:bg-white/10 transition-colors'>
                                        {card.icon}
                                        <p className={`${card.color} font-semibold text-sm sm:text-base`}>{card.title}</p>
                                        <p className='text-gray-400 text-xs'>{card.note}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8">
                                <a href={resume} download="Sachin_Saxena_Resume.pdf"
                                    className="px-6 py-2.5 rounded-full border border-purple-400/80 bg-purple-600/40 hover:bg-purple-600/60 text-white text-sm font-semibold transition-colors flex gap-2 justify-center items-center">
                                    <FaFileDownload aria-hidden="true" /> Download résumé
                                </a>
                                <a href={CONTACT_URL}
                                    className="px-6 py-2.5 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold text-center transition-colors">
                                    Get in touch
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </>
    )
}

export default AboutMe