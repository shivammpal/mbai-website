import React, { useState } from 'react';
import AnimatedPage from '../components/AnimatedPage';


const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically handle form submission,
    // e.g., send the data to a backend or an email service.
    console.log('Form submitted:', formData);
    alert('Thank you for your message!');
    setFormData({ name: '', email: '', message: '' }); // Reset form
  };

  const inputStyles = "w-full bg-neutral border-2 border-secondary/30 rounded-lg p-3 text-secondary focus:outline-none focus:border-warm transition-colors duration-300 placeholder-secondary/70 shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]";

  return (
    <AnimatedPage>
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-warm">Get in Touch</h1>
        <p className="mt-4 text-lg text-secondary">
          Have a project in mind or just want to say hello? Drop us a message.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-secondary mb-2">
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={handleChange}
            className={inputStyles}
            placeholder="Your Name"
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-secondary mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            className={inputStyles}
            placeholder="your.email@example.com"
            required
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-secondary mb-2">
            Message
          </label>
          <textarea
            name="message"
            id="message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            className={inputStyles}
            placeholder="Tell us about your project..."
            required
          ></textarea>
        </div>
        <div>
          <button
            type="submit"
            className="w-full px-8 py-3 font-bold text-secondary transition-all duration-300 rounded-lg bg-warm hover:bg-warm/90 hover:scale-105"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
    </AnimatedPage>
  );
};

export default Contact;