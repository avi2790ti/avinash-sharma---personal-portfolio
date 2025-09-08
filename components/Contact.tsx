import React, { useState } from 'react';
import Section from './Section';
import { EmailIcon, PhoneIcon, LinkedInIcon, InstagramIcon, GitHubIcon, SpinnerIcon } from './Icons';

type FormStatus = 'idle' | 'submitting' | 'success';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    
    // Simulate API call for demonstration
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });

      // Optional: Reset form back to idle after a few seconds
      setTimeout(() => setStatus('idle'), 5000);
    }, 2000);
  };

  const socialLinks = [
    { icon: <EmailIcon />, href: 'mailto:sharmaavinash57950@gmail.com', label: 'Email' },
    { icon: <PhoneIcon />, href: 'https://wa.me/917970892076', label: 'Phone/WhatsApp' },
    { icon: <LinkedInIcon />, href: 'https://www.linkedin.com/in/avinash-sharma-2-6a0b9a286', label: 'LinkedIn' },
    { icon: <InstagramIcon />, href: 'https://www.instagram.com/_avinash_boi?igsh=aWNzYm83emQ1cGcx', label: 'Instagram' },
    { icon: <GitHubIcon />, href: 'https://github.com/avi2790ti', label: 'GitHub' },
  ];

  return (
    <Section id="contact" title="Get In Touch">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <p className="text-lg text-gray-400">
            Have a project in mind or just want to say hello? My inbox is always open. I'll get back to you as soon as possible!
          </p>
          <div className="space-y-4">
            {socialLinks.map(({ icon, href, label }) => {
              const isExternalWebLink = href.startsWith('http');
              const linkAttributes = isExternalWebLink
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {};

              return (
                <a
                  key={label}
                  href={href}
                  {...linkAttributes}
                  className="flex items-center space-x-4 group text-gray-300 hover:text-white transition-colors duration-300"
                >
                  <span className="w-10 h-10 flex items-center justify-center border border-gray-700 rounded-full transition-all duration-300 group-hover:border-purple-500 group-hover:bg-purple-500/10 group-hover:text-purple-300 pulse-on-hover">
                    {icon}
                  </span>
                  <span className="break-all">{label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="bg-white/5 p-6 sm:p-8 rounded-2xl border border-gray-800 backdrop-blur-md">
          {status === 'success' ? (
            <div className="text-center py-10 transition-opacity duration-500 opacity-100 min-h-[356px] flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-white mb-4">Message Sent!</h3>
              <p className="text-gray-300">Thank you for reaching out. I'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="sr-only">Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.4)] outline-none transition-all duration-300 placeholder:text-gray-500"
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.4)] outline-none transition-all duration-300 placeholder:text-gray-500"
                />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Message</label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  required
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.4)] outline-none transition-all duration-300 placeholder:text-gray-500"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full h-[48px] flex justify-center items-center bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.6)] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? <SpinnerIcon /> : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
       <p className="text-center text-gray-400 mt-16 text-lg">
            Available for freelance & collaboration projects 🚀
        </p>
    </Section>
  );
};

export default Contact;