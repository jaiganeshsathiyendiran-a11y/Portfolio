import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCheck } from 'react-icons/fi';

const CONTACT_INFO = [
  { icon: FiMail, label: 'Email', value: 'jaiganeshsathiyendiran@gmail.com', href: 'mailto:jaiganeshsathiyendiran@gmail.com', color: '#2563EB' },
  { icon: FiPhone, label: 'Phone', value: '+91 9360232663', href: 'tel:+91 9360232663', color: '#D4AF37' },
  { icon: FiMapPin, label: 'Location', value: 'Tamil Nadu, India', href: null, color: '#B22222' },
  { icon: FiGithub, label: 'GitHub', value: 'github.com/jaiganesh', href: ' https://share.google/c4S9zFcYefDRdjnsd', color: '#181717' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/jaiganesh', href: 'https://www.linkedin.com/in/jai-ganesh0310', color: '#0A66C2' },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("access_key", "f78be51b-0ba2-491b-b46f-5797b8ec072b");
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("subject", form.subject);
      formData.append("message", form.message);

      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28"
      style={{ background: 'linear-gradient(180deg, #F8FAFC, #FFFFFF)' }}>
      <div className="container" ref={ref}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="section-eyebrow justify-center mb-3">Let's Connect</p>
          <h2 className="section-title">Get In <span style={{ color: '#D4AF37' }}>Touch</span></h2>
          <p className="mt-3 text-sm max-w-md mx-auto" style={{ color: '#475569' }}>
            Open to internship opportunities, collaborations, and interesting conversations about AI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="p-6 rounded-2xl mb-6"
              style={{ background: 'linear-gradient(135deg, #0F172A, #1E293B)' }}>
              <h3 className="text-base font-bold text-white mb-1">Open to Opportunities</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Actively seeking internships and entry-level roles in Machine Learning, AI Engineering,
                and Full-Stack Development. Let's build something incredible together.
              </p>
            </div>

            {CONTACT_INFO.map(({ icon: Icon, label, value, href, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 bg-white hover:border-yellow-300 transition-all group"
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: `${color}12` }}>
                  <Icon size={16} style={{ color }} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 mb-0.5">{label}</div>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer"
                      className="text-xs font-semibold hover:underline truncate block"
                      style={{ color: '#0F172A' }}>
                      {value}
                    </a>
                  ) : (
                    <span className="text-xs font-semibold" style={{ color: '#0F172A' }}>{value}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100"
              style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.06)' }}>
              <h3 className="text-lg font-bold mb-5" style={{ color: '#0F172A' }}>Send a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: 'name', label: 'Your Name', placeholder: 'John Doe', type: 'text' },
                    { name: 'email', label: 'Email Address', placeholder: 'john@example.com', type: 'email' },
                  ].map(field => (
                    <div key={field.name}>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: '#475569' }}>
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: '#475569' }}>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Internship Opportunity / Collaboration"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: '#475569' }}>Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    rows={5}
                    required
                    style={{ resize: 'vertical', minHeight: '120px' }}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full btn-primary justify-center py-3"
                  style={{ background: submitted ? '#16A34A' : 'linear-gradient(135deg, #D4AF37, #B8962E)' }}
                >
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.span key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                        <FiCheck size={16} /> Message Sent!
                      </motion.span>
                    ) : (
                      <motion.span key="send" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                        <FiSend size={16} /> Send Message
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
