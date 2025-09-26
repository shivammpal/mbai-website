import React from 'react';
import ServiceCard from '../components/ServiceCard';
import { FaGlobe, FaRobot, FaComments } from 'react-icons/fa'; // Using react-icons for icons
import AnimatedPage from '../components/AnimatedPage';
import HeroBackground from '../components/HeroBackground';
import usePageTitle from '../hooks/usePageTitle';

const servicesData = [
  {
    title: '3D Websites',
    description: 'Immersive, interactive websites built with modern 3D technologies that captivate and engage your audience.',
    icon: <FaGlobe />,
    image: 'https://images.pexels.com/photos/2079241/pexels-photo-2079241.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
  },
  {
    title: 'AI Agents',
    description: 'Intelligent, autonomous agents designed to automate complex tasks and streamline your business operations.',
    icon: <FaRobot />,
    image: 'https://images.pexels.com/photos/5380659/pexels-photo-5380659.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
  },
  {
    title: 'Custom Bots',
    description: 'Tailor-made bots for platforms like Discord and Telegram to enhance community engagement and management.',
    icon: <FaComments />,
    image: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
  },
];

const Services = () => {
  usePageTitle('Our Services'); // Use the hook
  return (
    <AnimatedPage>
      <div className="relative min-h-screen">
        <HeroBackground />
        <div className="relative z-10 max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-warm">Our Services</h1>
            <p className="mt-4 text-lg text-secondary">
              We leverage cutting-edge technology to build the next generation of digital solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                image={service.image}
              />
            ))}
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Services;