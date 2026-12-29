import { Button } from '@mui/material';
import React from 'react';
import bgImg from '../../Assets/portfolio.jpg';
import portfolioImg1 from '../../Assets/PortfolioImg1.jpeg';
import portfolioImg2 from '../../Assets/PortfolioImg2.jpeg';
import portfolioImg3 from '../../Assets/PortfolioImg3.jpeg';
import portfolioImg4 from '../../Assets/PortfolioImg4.jpeg';
import portfolioImg5 from '../../Assets/PortfolioImg5.jpeg';
import portfolioImg6 from '../../Assets/PortfolioImg6.jpeg';
import portfolioImg7 from '../../Assets/PortfolioImg7.jpeg';

const PortfolioImage = ({ src, alt }) => (
  <div className="w-32 h-32 md:w-40 md:h-40 flex justify-center items-center transform transition-transform duration-300 hover:scale-105">
    <img
      className="w-full h-full rounded-lg border-4 border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300"
      src={src}
      alt={alt}
    />
  </div>
);

const ServiceItem = ({ name, image }) => (
  <li className="mb-3 flex items-center text-gray-800 text-base md:text-lg font-medium hover:text-blue-500 transition-colors duration-300">
    <img
      src={image}
      alt={name}
      className="w-10 h-10 md:w-12 md:h-12 rounded-full mr-4 object-cover shadow-md"
    />
    <a href="/" className="hover:underline">{name}</a>
  </li>
);

const Portfolio = () => {
  const portfolioImages = [
    portfolioImg1,
    portfolioImg2,
    portfolioImg3,
    portfolioImg4,
    portfolioImg5,
    portfolioImg6,
    portfolioImg7,
    "https://images.pexels.com/photos/1042152/pexels-photo-1042152.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/2526105/pexels-photo-2526105.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/356065/pexels-photo-356065.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/12876490/pexels-photo-12876490.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/2747446/pexels-photo-2747446.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/6332037/pexels-photo-6332037.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/4121047/pexels-photo-4121047.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/9743193/pexels-photo-9743193.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/4993206/pexels-photo-4993206.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/61129/pexels-photo-61129.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/870170/pexels-photo-870170.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/11733344/pexels-photo-11733344.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/1102388/pexels-photo-1102388.jpeg?auto=compress&cs=tinysrgb&w=800"
  ];

  const ourServices = [
    { name: "Caterers", image: "https://images.pexels.com/photos/2291367/pexels-photo-2291367.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
    { name: "Flower Decoration", image: "https://images.pexels.com/photos/6479601/pexels-photo-6479601.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { name: "Weeding", image: "https://images.pexels.com/photos/2060240/pexels-photo-2060240.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
    { name: "Birthday party", image: "https://images.pexels.com/photos/9714788/pexels-photo-9714788.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
    { name: "DJ night", image: "https://images.pexels.com/photos/3648641/pexels-photo-3648641.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
    { name: "Mehendi", image: "https://images.pexels.com/photos/6387627/pexels-photo-6387627.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
    { name: "Make-up & Hair", image: "https://images.pexels.com/photos/725462/pexels-photo-725462.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
    { name: "Photography", image: "https://images.pexels.com/photos/225157/pexels-photo-225157.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" }
  ];

  return (
    <div className="flex flex-col">
      {/* Background Image Section */}
      <div
        className="flex flex-col justify-center items-center w-full h-64 sm:h-72 md:h-80 lg:h-96 xl:h-[500px] bg-cover bg-center shadow-lg"
        style={{
          backgroundImage: `url(${bgImg})`,
        }}
      >
        <h1 className="text-white text-3xl md:text-4xl font-semibold drop-shadow-md">Our Portfolio</h1>
      </div>

      {/* Portfolio Section */}
      <div className="flex flex-col lg:flex-row justify-center items-start w-full px-4 py-4 gap-6">
        <div className="w-full lg:w-3/5 flex flex-wrap justify-center md:justify-start py-4 gap-4">
          {portfolioImages.map((item, index) => (
            <PortfolioImage key={index} src={item} alt={`portfolio-img-${index}`} />
          ))}
        </div>

        {/* Services Section */}
        <div className="w-full lg:w-2/5 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">Our Services</h2>
          <ul className="list-none space-y-4">
            {ourServices.map((service, index) => (
              <ServiceItem key={index} name={service.name} image={service.image} />
            ))}
          </ul>

          <div className="mt-6 flex justify-center">
            <Button variant="contained" style={{ backgroundColor: "#02706b" }} className="py-3 px-6 rounded-lg text-white shadow-md hover:bg-teal-600 transition-all duration-300">
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
