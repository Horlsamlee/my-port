import React, { useState } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

// Contact Data Structure


export default function Contact({ isDark }) {
  const {contactData} = portfolioData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    // Validate form
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus({
        type: 'error',
        message: 'Please fill in all required fields.'
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully! I\'ll get back to you soon.'
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Failed to send message. Please try again or email me directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id='contact' className={`p-8 md:p-16 
    ${isDark ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="inline-flex flex-col items-start">
        <h2 className={`text-[24px] sm:text-3xl md:text-[32px] font-bold`}>
          CONTACT
        </h2>
                <span className="h-[3px] w-full bg-linear-to-r from-[#2A2A2A] to-[#F4F4F4]"></span>
                </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-10 md:mt-12">

          <div className='max-w-xl'>
            <h3 className={`text-3xl md:text-4xl md:text-5xl font-bold mb-6 leading-tight
              ${isDark ? 'text-white' : 'text-black'}`}>
              {contactData.heading}
            </h3>
            
            <p className={`text-lg mb-12 leading-relaxed ${isDark ? 'text-[#CCCCCC]' : 'text-[#6B6A6A]'}`}>
              {contactData.description}
            </p>

            {/* Contact Methods */}
            <div className="space-y-6">
              {/*contact */}
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 
                  ${isDark ? 'bg-black text-[#FDFDFD] border border-[#333333]' : 'bg-white text-black border border-[#A4A4A4]'}`}>
                  <Mail className={`w-6 h-6
                  ${isDark ? 'text-[#FDFDFD]' : 
                    'text-black'}`} />
                </div>
                <div>
                  <h4 className="font-medium text-lg mb-1">Contact</h4>
                  <a 
                    href={`mailto:${contactData.email}`}
                    className={`${isDark ? 'text-gray-300' : 'text-gray-900'}`}
                  >
                    {contactData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${isDark ? 'bg-black text-[#FDFDFD] border border-[#333333]' : 'bg-white text-black border border-[#A4A4A4]'}`}>
                  <MapPin className={`w-6 h-6 ${isDark ? 'text-[#FDFDFD]' : 
                    'text-black'}`} />
                </div>
                <div>
                  <h4 className="font-medium text-lg mb-1">Location</h4>
                  <p className={`${isDark ? 'text-gray-300' : 'text-gray-900'}`}>{contactData.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`bg-[#FFFFFF] rounded-xl md:rounded-3xl p-4 md:p-8 border shadow-xl ${isDark ? 'bg-black border-[#262626]' : 'bg-white border-[#CFCECE] '}`}>
            <div className="space-y-3 md:space-y-6">
              {/* Name and Email Row */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`w-full px-4 py-3 border  rounded-xl focus:outline-none focus:ring-1 focus:ring-[#2a2a2a] transition-all ${isDark ? 'bg-[#0B0B0B] border-[#3A3A3A]' : 'bg-[#FAFAFA] border-[#D7D2D2]'}`}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@gmail.com"
                   className={`w-full px-4 py-3 border  rounded-xl focus:outline-none focus:ring-1 focus:ring-[#2a2a2a] transition-all ${isDark ? 'bg-[#0B0B0B] border-[#3A3A3A]' : 'bg-[#FAFAFA] border-[#D7D2D2]'}`}
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can i help you?"
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-1 focus:ring-gray-900 transition-all
                  ${isDark ? 'bg-[#0B0B0B] border-[#3A3A3A]' : 'bg-[#FAFAFA] border-[#D7D2D2]'}`}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Tell me about your project..."
                  className={`w-full h-20 md:h-32 px-4 py-3 border rounded-xl focus:outline-none focus:ring-1 focus:ring-gray-900 transition-all resize-none  ${isDark ? 'bg-[#0B0B0B] border-[#3A3A3A]' : 'bg-[#FAFAFA] border-[#D7D2D2]'}`}
                ></textarea>
              </div>

              {/* Status Message */}
              {status.message && (
                <div className={`p-4 rounded-xl  ${
                  status.type === 'success' 
                    ? 'bg-green-50 text-green-800 border border-green-200' 
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                  {status.message}
                </div>
              )}

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`w-full py-3 md:py-4 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${isDark ? 'bg-[#FDFDFD] text-black hover:bg-[#f7f7f7]' : 'bg-[#2A2A2A] hover:bg-[#222222] text-white'}`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}