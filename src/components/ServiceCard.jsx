import React from 'react';
import { useNavigate } from 'react-router-dom';

const ServiceCard = ({ title, description, icon, image }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/portfolio');
  };

  return (
    <div className="relative w-full h-96 bg-primary/40 backdrop-blur-sm rounded-2xl border border-accent/20 p-8 flex flex-col items-start justify-end cursor-pointer" onClick={handleClick}>
      <div className="relative z-10 w-full">
        <div className="perspective-1000">
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover rounded-lg mb-4 transition-all duration-500 hover:scale-110 hover:rotateY-12 hover:shadow-2xl hover:shadow-accent/50"
          />
        </div>
        <h3 className="text-2xl font-bold text-dark-gray mb-2">{title}</h3>
        <p className="text-dark-gray/80">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;
