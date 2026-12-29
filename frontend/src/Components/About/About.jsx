import React from 'react';

const About = () => {
  const backgroundImage =
    'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'; // Hero Section Image

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section
        className="relative h-[60vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black opacity-40 z-10"></div>
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <h1 className="text-5xl font-extrabold text-white text-center">
            Welcome to Samsidhhi Event Management
          </h1>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-700 mb-4">Who We Are</h2>
        <p className="text-lg text-gray-600 mb-8">
          Samsidhhi Event Management is your go-to partner for creating memorable and personalized events. We specialize in end-to-end event solutions, ensuring every detail is meticulously handled.
        </p>
        <img
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
          alt="About Us"
          className="w-full h-auto rounded-lg shadow-lg mb-8"
        />
      </section>

      {/* Our Values Section */}
      <section className="bg-gradient-to-r from-blue-500 to-teal-500 text-white py-16 px-6">
        <div className="max-w-screen-lg mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Innovation',
                content:
                  'We bring fresh, innovative ideas to every event, ensuring a unique experience.',
                image:
                  'https://images.pexels.com/photos/3184305/pexels-photo-3184305.jpeg?auto=compress&cs=tinysrgb&h=350',
              },
              {
                title: 'Customer Focus',
                content:
                  'Our client’s satisfaction is our top priority, and we always tailor our services to their needs.',
                image:
                  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&h=350',
              },
              {
                title: 'Excellence',
                content:
                  'We deliver exceptional quality, from planning to execution, with an emphasis on perfection.',
                image:
                  'https://images.pexels.com/photos/3184356/pexels-photo-3184356.jpeg?auto=compress&cs=tinysrgb&h=350',
              },
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p className="text-black">{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-700">Our Approach</h2>
          <p className="text-lg text-gray-600 mt-4">
            Our approach to event management is client-centered. We listen carefully to your needs and deliver innovative, seamless solutions.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {[
            {
              title: 'Innovation',
              content: 'We bring fresh, innovative ideas to every event, ensuring a unique experience.',
              image: 'https://images.pexels.com/photos/3184305/pexels-photo-3184305.jpeg?auto=compress&cs=tinysrgb&h=250',
            },
            {
              title: 'Customer Focus',
              content: 'Our client’s satisfaction is our top priority, and we always tailor our services to their needs.',
              image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&h=250',
            },
            {
              title: 'Excellence',
              content: 'We deliver exceptional quality, from planning to execution, with an emphasis on perfection.',
              image: 'https://images.pexels.com/photos/3184356/pexels-photo-3184356.jpeg?auto=compress&cs=tinysrgb&h=250',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-gray-100 p-6 rounded-lg shadow-lg w-[250px]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-20 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
              <p className="text-sm text-gray-700">{item.content}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="bg-gray-200 py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-700 mb-6">
          Our Mission & Vision
        </h2>
        <div className="max-w-screen-md mx-auto">
          <p className="text-lg text-gray-600 mb-8">
            Our mission is to create exceptional events that exceed expectations, ensuring a memorable experience for all participants. Our vision is to become the leading event management company by providing innovative and customized services.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
