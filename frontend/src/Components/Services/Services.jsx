import React from 'react';
import { Button } from '@mui/material';

const Service = () => {
    const backgroundImage =
        'https://images.pexels.com/photos/1024965/pexels-photo-1024965.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2';

    const OurServices = [
        { name: 'Caterers', image: 'https://images.pexels.com/photos/2291367/pexels-photo-2291367.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' },
        { name: 'Flower Decoration', image: 'https://images.pexels.com/photos/6479601/pexels-photo-6479601.jpeg?auto=compress&cs=tinysrgb&w=800' },
        { name: 'Wedding', image: 'https://images.pexels.com/photos/2060240/pexels-photo-2060240.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' },
        { name: 'Birthday Party', image: 'https://images.pexels.com/photos/9714788/pexels-photo-9714788.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' },
        { name: 'DJ Night', image: 'https://images.pexels.com/photos/3648641/pexels-photo-3648641.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' },
        { name: 'Mehendi', image: 'https://images.pexels.com/photos/6387627/pexels-photo-6387627.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' },
        { name: 'Make-up & Hair', image: 'https://images.pexels.com/photos/725462/pexels-photo-725462.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' },
        { name: 'Photography', image: 'https://images.pexels.com/photos/225157/pexels-photo-225157.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' },
    ];

    const text = `Samsidhhi Event Management company provides complete event management services in Tamluk, India from a pin to an aeroplane. You name it, we have it.
We specialize in corporate events, wedding planning, conferences, seminars, brand activation, fashion shows, and much more.
If your events need to be properly managed, conceived, and deliver positive results, Samsidhhi Event Management company is your answer.
We offer complete event planning & services, programming & production, entertainment & special event coordination, high-quality activities, and event promotion.
We hope to serve you. On that special day, you and your guests can enjoy a grand event leaving with nothing to do except enjoy yourself.`;

    const lines = text.split('\n');

    return (
        <div className="flex flex-col w-full h-full">
            {/* Header Section */}
            <div
                className="w-full h-80 flex items-center justify-center"
                style={{
                    backgroundImage: `url(${backgroundImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <h1 className="text-4xl font-bold text-white shadow-lg">Our Services</h1>
            </div>

            {/* Content Section */}
            <div className="flex flex-wrap px-4 py-8">
                {/* Left Section */}
                <div className="w-full lg:w-3/5">
                    <div className="text-gray-800 px-4">
                        <h2 className="text-2xl font-semibold mb-4">Event Management Services in Tamluk, India</h2>
                        <p className="text-sm text-gray-600 whitespace-pre-line">
                            {lines.map((line, index) => (
                                <React.Fragment key={index}>
                                    {line}
                                    <br />
                                </React.Fragment>
                            ))}
                        </p>
                    </div>

                    <div className="mt-6 px-4">
                        <h2 className="text-2xl font-semibold mb-4 border-b-2 border-gray-500">Our Services</h2>
                        <p className="text-gray-500 text-sm mb-4">
                            Samsidhhi Event Management offers complete event management services as mentioned below:
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {OurServices.map((service, index) => (
                                <div
                                    key={index}
                                    className="bg-gray-200 rounded-md shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
                                >
                                    <img
                                        src={service.image}
                                        alt={service.name}
                                        className="w-full h-36 object-cover"
                                    />
                                    <h3 className="text-center text-sm font-semibold text-gray-700 py-2">{service.name}</h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Section */}
                <div className="w-full lg:w-2/5 px-4 mt-8 lg:mt-0">
                    <div className="bg-gray-100 rounded-md shadow-md p-4">
                        <h3 className="text-lg font-bold text-gray-800 border-b-2 border-gray-500 mb-4">Quick Links</h3>
                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
                            {OurServices.map((service, index) => (
                                <li key={index}>
                                    <a href="/" className="text-blue-500 hover:underline">
                                        {service.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-6 text-center">
                            <Button variant="contained" style={{ backgroundColor: '#02706b' }}>
                                Book Now
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Service;
