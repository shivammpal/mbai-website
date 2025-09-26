import React, { useState, useEffect } from 'react';
import AnimatedPage from '../components/AnimatedPage';
import gym1 from '../assets/images/gym1.png';
import gym2 from '../assets/images/gym2.png';
import gym3 from '../assets/images/gym3.png';
import travel1 from '../assets/images/travel1.png';
import travel2 from '../assets/images/travel2.png';
import travel3 from '../assets/images/travel3.png';
import cloth1 from '../assets/images/cloth1.png';
import cloth2 from '../assets/images/cloth2.png';
import cloth3 from '../assets/images/cloth3.png';

const ImageSlider = ({ images, alt }) => {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return <img src={images[current]} alt={alt} className="w-full h-64 object-cover transition-opacity duration-500" />;
};

const Portfolio = () => {
  return (
    <AnimatedPage>
    <div className="w-full py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-green-900">Our Work</h1>
      </div>

      <div style={{backgroundColor: '#335c67'}} className="text-white p-6 mb-4 rounded-lg">
        <h2 className="text-2xl font-bold">Website</h2>
        <div className="mt-4">
          <h3 className="text-xl font-semibold mb-4">Static Websites</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={[gym1, gym2, gym3]} alt="Gym Website" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Gym Website</h4>
                <p className="text-white mt-1">A fitness website for gym enthusiasts.</p>
                <a href="https://coral-falcon-592667.hostingersite.com/" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center">Visit</a>
              </div>
            </div>
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={[travel1,travel2,travel3]} alt="Static Project 2" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Travel Website</h4>
                <p className="text-white mt-1">Travel webiste for explorers</p>
                <a href="https://poveda-mp43zwqzglhpkz26.builder-preview.com/" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center inline-block">Visit</a>
              </div>
            </div>
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={[cloth1,cloth2,cloth3]} alt="Static Project 3" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">cloth website</h4>
                <p className="text-white mt-1">Discover fashion that blends comfort, style and quality</p>
                <a href="https://feyer-ykb8o04vr5fejxjn.builder-preview.com/" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center inline-block">Visit</a>
              </div>
            </div>
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={['https://via.placeholder.com/300x200?text=1', 'https://via.placeholder.com/300x200?text=2', 'https://via.placeholder.com/300x200?text=3']} alt="Static Project 4" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Music production website</h4>
                <p className="text-white mt-1">Crafting high-quality music through expert recording and mastering to bring your sound to life.</p>
                <button className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center">Visit</button>
              </div>
            </div>
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={['https://via.placeholder.com/300x200?text=1', 'https://via.placeholder.com/300x200?text=2', 'https://via.placeholder.com/300x200?text=3']} alt="Static Project 5" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Portfolio Website</h4>
                <p className="text-white mt-1">Showcase your work with a stunning portfolio.</p>
                <button className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center">Visit</button>
              </div>
            </div>
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={['https://via.placeholder.com/300x200?text=1', 'https://via.placeholder.com/300x200?text=2', 'https://via.placeholder.com/300x200?text=3']} alt="Static Project 6" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Blog Website</h4>
                <p className="text-white mt-1">Personal blog to share your thoughts.</p>
                <button className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center">Visit</button>
              </div>
            </div>
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={['https://via.placeholder.com/300x200?text=1', 'https://via.placeholder.com/300x200?text=2', 'https://via.placeholder.com/300x200?text=3']} alt="Static Project 7" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Event Website</h4>
                <p className="text-white mt-1">Promote your events with an engaging site.</p>
                <button className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center">Visit</button>
              </div>
            </div>
          </div>

          <h3 className="text-xl font-semibold mb-4">Dynamic Websites</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={['https://via.placeholder.com/300x200?text=1', 'https://via.placeholder.com/300x200?text=2', 'https://via.placeholder.com/300x200?text=3']} alt="Dynamic Project 1" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Music production website</h4>
                <p className="text-white mt-1">Crafting high-quality music through expert recording, mixing, and mastering to bring your sound to life</p>
                <button className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center">Visit</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{backgroundColor: '#414833'}} className="text-white p-6 mb-4 rounded-lg">
        <h2 className="text-2xl font-bold">AI Chatbot</h2>
        <p>Placeholder text for AI chatbot section.</p>
      </div>

      <div style={{backgroundColor: '#3a5a40'}} className="text-white p-6 mb-4 rounded-lg">
        <h2 className="text-2xl font-bold">AI Agents</h2>
        <p>Placeholder text for AI agents section.</p>
      </div>
      
    </div>
    </AnimatedPage>
  );
};

export default Portfolio;
