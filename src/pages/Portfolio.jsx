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
import music1 from '../assets/images/music1.png';
import music2 from '../assets/images/music2.png';
import music3 from '../assets/images/music3.png';
import salon1 from '../assets/images/salon1.png';
import salon2 from '../assets/images/salon2.png';
import salon3 from '../assets/images/salon3.png';
import spa1 from '../assets/images/spa1.png';
import spa2 from '../assets/images/spa2.png';
import spa3 from '../assets/images/spa3.png';
import yoga1 from '../assets/images/yoga1.png';
import yoga2 from '../assets/images/yoga2.png';
import yoga3 from '../assets/images/yoga3.png';
import c1 from '../assets/images/c1.png';
import c2 from '../assets/images/c2.png';
import c3 from '../assets/images/c3.png';
import cl1 from '../assets/images/cl1.png';
import cl2 from '../assets/images/cl2.png';
import cl3 from '../assets/images/cl3.png';
import cl4 from '../assets/images/cl4.png';
import cl5 from '../assets/images/cl5.png';
import cl6 from '../assets/images/cl6.png';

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
        <h2 className="text-2xl font-bold">Websites</h2>
        <div className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
              <ImageSlider images={[music1,music2,music3]} alt="Static Project 4" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Music production website</h4>
                <p className="text-white mt-1">Crafting high-quality music through expert recording and mastering to bring your sound to life.</p>
                <a href="https://niqvistlite-alp2blkeolf9ogxz.builder-preview.com/" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center inline-block">Visit</a>
              </div>
            </div>
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={[salon1,salon2,salon3]} alt="Static Project 5" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Haircut Saloon Website</h4>
                <p className="text-white mt-1">Transform your look with expert cuts, modern styles, and personalized grooming</p>
                <a href="https://lightgoldenrodyellow-kingfisher-128516.hostingersite.com/" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center inline-block">Visit</a>
              </div>
            </div>
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={[spa1,spa2,spa3]} alt="Static Project 6" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Spa center Website</h4>
                <p className="text-white mt-1">Experience ultimate wellness with calming treatments and natural care</p>
                <a href="https://coral-leopard-921667.hostingersite.com/" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center inline-block">Visit</a>
              </div>
            </div>
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={[yoga1,yoga2,yoga3]} alt="Static Project 7" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Yoga Center Website</h4>
                <p className="text-white mt-1">Find balance of mind, body, and soul through yoga</p>
                <a href="https://indigo-snake-465528.hostingersite.com/" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center inline-block">Visit</a>
              </div>
            </div>
            <div style={{backgroundColor: '#333d29'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={[c1,c2,c3]} alt="Static Project 6" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Construction site Website</h4>
                <p className="text-white mt-1">Trusted construction solutions that stand the test of time</p>
                <a href="https://green-turtle-775823.hostingersite.com/" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center inline-block">Visit</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{backgroundColor: '#414833'}} className="text-white p-6 mb-4 rounded-lg">
        <h2 className="text-2xl font-bold">Webapps</h2>
        <div className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div style={{backgroundColor: '#3a5a40'}} className="rounded-lg shadow-md overflow-hidden flex flex-col border-2 border-[#283618] hover:shadow-lg hover:scale-105 transition-transform duration-300">
              <ImageSlider images={[cl1,cl2,cl3,cl4,cl5,cl6]} alt="Web app 1" />
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold text-[#fdf0d5]">Clinic Webapp</h4>
                <p className="text-white mt-1">Connecting patients and doctors with seamless care</p>
                <a href="https://clinic-project-ebon.vercel.app/" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-black text-[#fdf0d5] px-4 py-2 rounded hover:bg-gray-800 text-center inline-block">Visit</a>
              </div>
            </div>
          </div>
        </div>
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
