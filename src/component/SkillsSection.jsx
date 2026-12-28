import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript, SiHtml5, SiBootstrap, SiRedux, SiMui,
  SiNodedotjs, SiMongodb, SiExpress, SiGit, SiGithub, SiVite, SiPostman, SiMysql,
} from 'react-icons/si';
import { FaReact } from 'react-icons/fa';
import { IoLogoCss3 } from 'react-icons/io';
import { FcLinux } from 'react-icons/fc';
import Lightfall from './Effect/Lightfall';
import api from '../assets/api.png';
import auth from '../assets/auth.png';
import '../component/CSS/TargetCursor.css';
import './CSS/style.css';
import Footer from './Footer';
import PageTitle from './PageTitle';

const img = (src) => () => <img src={src} alt="" className="h-6 w-6 object-contain" />;

// [name, Icon, icon color]
const LAYERS = [
  { name: 'Interface', note: 'What people see and touch', light: '#FF9FFC', skills: [
    ['React', FaReact, '#22D3EE'], ['Next.js', SiNextdotjs, '#fff'], ['TypeScript', SiTypescript, '#3178C6'],
    ['JavaScript', SiJavascript, '#F7DF1E'], ['Redux', SiRedux, '#a678e8'], ['Tailwind', SiTailwindcss, '#06B6D4'],
    ['Material UI', SiMui, '#007FFF'], ['Bootstrap', SiBootstrap, '#a178df'], ['HTML5', SiHtml5, '#E34F26'],
    ['CSS', IoLogoCss3, '#3b9be0']] },
  { name: 'Server', note: 'Where requests are handled', light: '#A78BFA', skills: [
    ['Node.js', SiNodedotjs, '#4ec04e'], ['Express', SiExpress, '#fff'], ['REST API', img(api)], ['JWT', img(auth)]] },
  { name: 'Data', note: 'Where it is stored', light: '#22D3EE', skills: [
    ['MongoDB', SiMongodb, '#47A248'], ['MySQL', SiMysql, '#00A4C7']] },
  { name: 'Tools', note: 'How it gets built', light: '#FF8A4C', skills: [
    ['Git', SiGit, '#F05032'], ['GitHub', SiGithub, '#fff'], ['Vite', SiVite, '#8b90ff'],
    ['Postman', SiPostman, '#FF6C37'], ['Linux', FcLinux]] },
];

// Dummy data: list only skills each project really uses
const USED_IN = {
  Yatrivo: ['React.js',"Next.js", 'Node.js', 'Express', 'MongoDB',"JavaScript","Git","GitHub"],
  "Smart Attendance System": ['React', 'Node.js', 'Express', 'REST API',"Redux","Git","GitHub"],
  "Ticket Management System": ['React', 'JavaScript', 'Tailwind', 'Vite',"Material UI","Git","GitHub"],
  'K Blog': ["React.js",'Node.js', 'JWT', 'MongoDB', 'Postman',"Bootstrap"],
  "Peronal Note App":["React.js"]
};

const projectsFor = (skill) => Object.keys(USED_IN).filter((p) => USED_IN[p].includes(skill));
const LIGHT_COLORS = ['#A6C8FF', '#5227FF', '#FF9FFC'];

function SkillsSection() {
  const [picked, setPicked] = useState('React');
  const reduce = useReducedMotion();

  return (
    <>
      <PageTitle title="Skills" />
      <div className="relative isolate min-h-screen w-full overflow-hidden bg-[#03001c] text-white">
        {!reduce && (
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 opacity-30">
            <Lightfall colors={LIGHT_COLORS} dpr={1} mouseInteraction={false} />
          </div>
        )}

        <div className="mx-auto max-w-4xl px-4 pb-24 pt-28">
          <h1 className="w-fit bg-gradient-to-r from-orange-400 via-pink-400 to-cyan-400 bg-clip-text pb-2 text-5xl font-extrabold text-transparent md:text-7xl">
            My skills
          </h1>
          <p className="mt-3 text-slate-300">Tap a skill with a dot to see where I used it.</p>

          <div className="relative mt-14">
            {/* One beam passing through every layer of the stack */}
            <motion.div aria-hidden="true" className="absolute bottom-0 left-2 top-0 w-px origin-top bg-gradient-to-b from-pink-300 via-cyan-300 to-orange-400"
              initial={{ scaleY: reduce ? 1 : 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.8, ease: 'easeIn' }} />

            {LAYERS.map((layer) => (
              <section key={layer.name} className="relative mb-12 pl-9 last:mb-0 md:pl-14">
                <span aria-hidden="true" className="absolute left-[2px] top-2 h-[13px] w-[13px] rounded-full bg-white"
                  style={{ boxShadow: `0 0 18px 6px ${layer.light}` }} />
                <h2 className="text-2xl font-bold" style={{ color: layer.light }}>{layer.name}</h2>
                <p className="text-sm text-slate-400">{layer.note}</p>

                <ul className="mt-4 flex flex-wrap gap-3">
                  {layer.skills.map(([name, Icon, color]) => {
                    const used = projectsFor(name).length > 0;
                    const active = picked === name;
                    const Tag = used ? 'button' : 'div';
                    return (
                      <li key={name}>
                        <Tag
                          {...(used && { type: 'button', onClick: () => setPicked(name), 'aria-pressed': active })}
                          className={`flex items-center gap-2 rounded-xl border bg-[#0b0630] px-4 py-3 text-sm ${used ? 'cursor-target hover:-translate-y-0.5 transition-transform' : ''} ${active ? 'border-white' : 'border-white/15'}`}
                          style={active ? { boxShadow: `0 0 22px ${layer.light}99` } : undefined}
                        >
                          <Icon style={{ color }} className="text-2xl" />
                          {name}
                          {used && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: layer.light }} />}
                        </Tag>
                      </li>
                    );
                  })}
                </ul>

                <div aria-live="polite">
                  <AnimatePresence initial={false}>
                    {layer.skills.some(([name]) => name === picked) && (
                      <motion.p key={picked} className="overflow-hidden text-slate-200"
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                        <span className="block pt-4">{picked} is used in <strong>{projectsFor(picked).join(', ')}</strong>.</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </section>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default SkillsSection;