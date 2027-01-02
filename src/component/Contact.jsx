import React, { useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion, useReducedMotion } from 'motion/react';
import { HiOutlineMail, HiOutlineDeviceMobile } from "react-icons/hi";
import { SlSocialLinkedin } from "react-icons/sl";
import { SiGithub } from "react-icons/si";
import Lightfall from './Effect/Lightfall';
import '../component/CSS/TargetCursor.css'
import Footer from './Footer';
import PageTitle from './PageTitle';

const LIGHT_COLORS = ['#A6C8FF', '#5227FF', '#FF9FFC'];
const EMAIL = 'saxenasachin186@gmail.com';
const EMPTY = { first_name: '', last_name: '', email: '', message: '', company: '' };

const CONNECT = [
    { Icon: HiOutlineMail, label: 'Email', value: EMAIL, link: `mailto:${EMAIL}`, color: '#A78BFA' },
    { Icon: HiOutlineDeviceMobile, label: 'Phone', value: '+91 73555 47632', link: 'tel:+917355547632', color: '#34D399' },
    { Icon: SlSocialLinkedin, label: 'LinkedIn', value: 'in/sachin-saxena', link: 'https://www.linkedin.com/in/sachin-saxena-429487239/', color: '#38BDF8' },
    { Icon: SiGithub, label: 'GitHub', value: 'Sachinsaxen27', link: 'https://github.com/Sachinsaxen27', color: '#FFFFFF' },
];

const INPUT = 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500 transition focus:border-cyan-300 focus:bg-cyan-300/5 focus:outline-none focus:shadow-[0_0_20px_rgba(34,211,238,0.25)]';

function Field({ label, name, as: Tag = 'input', ...props }) {
    return (
        <label className="block">
            <span className="mb-1.5 block text-sm text-slate-200">{label}</span>
            <Tag name={name} className={INPUT} {...props} />
        </label>
    );
}

function Contact() {
    const [form, setForm] = useState(EMPTY);
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error
    const reduce = useReducedMotion();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (status !== 'sending') setStatus('idle');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.company) return; // hidden field that only bots fill
        setStatus('sending');
        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                { name: `${form.first_name} ${form.last_name}`.trim(), email: form.email, message: form.message },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );
            setForm(EMPTY);
            setStatus('sent');
        } catch (error) {
            console.error('Email failed:', error);
            setStatus('error');
        }
    };

    return (
        <>
            <PageTitle title="Contact" />
            <div className="relative min-h-screen w-full overflow-hidden text-left text-white">
                <div className="absolute inset-0 opacity-60">
                    <Lightfall colors={LIGHT_COLORS} backgroundColor="#0A29FF" />
                </div>

                <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-6xl items-center gap-10 px-4 pb-16 pt-28 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <p className="w-fit rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1.5 text-sm text-emerald-300">Open to work · Remote</p>
                        <h1 className="mt-5 text-5xl font-extrabold leading-tight md:text-7xl">
                            Let’s build
                            <span className="block bg-linear-to-r from-orange-400 via-pink-400 to-cyan-400 bg-clip-text pb-2 text-transparent">something.</span>
                        </h1>
                        <p className="mt-3 text-slate-300">The fastest way is email. I reply within a working day.</p>

                        <ul className="mt-8 grid gap-3 min-[480px]:grid-cols-2">
                            {CONNECT.map(({ Icon, label, value, link, color }) => (
                                <li key={label}>
                                    <a href={link} {...(link.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                                        className="cursor-target group block h-full rounded-2xl border border-white/10 bg-[#0b0630]/90 p-4 transition hover:-translate-y-1 hover:border-cyan-300/60">
                                        <span className="text-2xl" style={{ color }}><Icon aria-hidden="true" /></span>
                                        <span className="mt-3 flex justify-between text-sm font-semibold">
                                            {label}<span aria-hidden="true" className="text-slate-500 group-hover:text-cyan-300">↗</span>
                                        </span>
                                        <span className="block break-all text-xs text-slate-400">{value}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="rounded-3xl bg-linear-to-br from-orange-500 via-purple-600 to-cyan-400 p-px shadow-[0_0_60px_rgba(124,58,237,0.4)]">
                        <div className="relative overflow-hidden rounded-3xl bg-[#090426] p-5 sm:p-8">
                            <form onSubmit={handleSubmit}>
                                <h2 className="mb-5 text-xl font-bold">Send me a message</h2>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <Field label="First name" name="first_name" value={form.first_name} onChange={handleChange} autoComplete="given-name" required />
                                    <Field label="Last name (optional)" name="last_name" value={form.last_name} onChange={handleChange} autoComplete="family-name" />
                                </div>
                                <div className="mt-4 space-y-4">
                                    <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" placeholder="you@example.com" required />
                                    <Field label="Message" name="message" as="textarea" rows={5} maxLength={1000} value={form.message} onChange={handleChange} placeholder="What would you like to build?" required />
                                </div>
                                <p className="mt-1 text-right text-xs text-slate-400">{form.message.length}/1000</p>
                                <input type="text" name="company" value={form.company} onChange={handleChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                                <button type="submit" disabled={status === 'sending'}
                                    className="cursor-target mt-3 w-full cursor-pointer rounded-xl bg-linear-to-r from-orange-600 to-pink-600 px-6 py-3.5 font-semibold transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-white disabled:cursor-wait disabled:opacity-60">
                                    {status === 'sending' ? 'Sending…' : 'Send message'}
                                </button>
                                <p role="status" className={`mt-3 min-h-5 text-sm ${status === 'error' ? 'text-red-300' : 'text-emerald-300'}`}>
                                    {status === 'sent' && 'Message sent. Thank you!'}
                                    {status === 'error' && `Your message didn’t send. Try again or email ${EMAIL}.`}
                                </p>
                            </form>

                            {/* A streak of light carries the message away */}
                            {status === 'sent' && !reduce && (
                                <motion.span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-40 w-0.5 bg-linear-to-b from-white to-transparent"
                                    initial={{ y: 700 }} animate={{ y: -200 }} transition={{ duration: 1.1, ease: 'easeIn' }}>
                                    <span className="absolute -left-[5px] top-0 h-3 w-3 rounded-full bg-white shadow-[0_0_20px_8px_#22d3ee]" />
                                </motion.span>
                            )}
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </>
    )
}

export default Contact