import React, { useState } from 'react';
import './Style.css';
import CallIcon from '@mui/icons-material/Call';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import { Box, Button, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { useDispatch, useSelector } from 'react-redux';

const Contact = () => {
    const dispatch = useDispatch();
    const contactState = useSelector((state) => state.contact);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        describe: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // dispatch(sendContactForm(formData));
    };

    return (
        <div className="flex flex-col justify-center items-center">
            {/* Header Section */}
            <div className="flex justify-center items-center w-full h-40 bg-gray-200">
                <h1 className="text-4xl md:text-5xl font-semibold text-blue-800">Contact Us</h1>
            </div>

            {/* Intro Section */}
            <div className="text-center px-6 py-6">
                <h2 className="text-xl md:text-2xl font-medium text-gray-700">Contact Samsidhhi Event Management</h2>
                <p className="text-sm md:text-base text-gray-600 mt-2">
                    Planning for an event and need assistance? Call us or fill out the form below for guidance and support.
                </p>
            </div>

            {/* Contact Details */}
            <div className="flex flex-wrap justify-around items-center w-full px-4">
                <div className="flex flex-col items-center p-4 w-48">
                    <div className="flex justify-center items-center w-16 h-16 rounded-full bg-teal-600">
                        <CallIcon sx={{ color: "#FFFFFF" }} fontSize="large" />
                    </div>
                    <a href="tel:8250083067" className="text-teal-700 mt-2 text-sm hover:underline">
                        7602242575
                    </a>
                </div>
                <div className="flex flex-col items-center p-4 w-48">
                    <div className="flex justify-center items-center w-16 h-16 rounded-full bg-amber-600">
                        <LocationOnIcon sx={{ color: "#FFFFFF" }} fontSize="large" />
                    </div>
                    <p className="text-amber-700 mt-2 text-sm text-center">
                        Khanchi, NandaKumar, East Mednapore, 721643
                    </p>
                </div>
                <div className="flex flex-col items-center p-4 w-48">
                    <div className="flex justify-center items-center w-16 h-16 rounded-full bg-indigo-600">
                        <EmailIcon sx={{ color: "#FFFFFF" }} fontSize="large" />
                    </div>
                    <a href="mailto:sumitachar1997@gmail.com" className="text-indigo-700 mt-2 text-sm hover:underline">
                        sumitachar1997@gmail.com
                    </a>
                </div>
            </div>

            {/* Contact Form */}
            <div className="flex flex-col items-center w-11/12 md:w-9/12 lg:w-7/12 bg-gray-100 rounded-lg shadow-md p-6 mt-8">
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-4">Contact Form</h2>
                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{
                        '& .MuiTextField-root': { m: 1, width: '100%' },
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 2,
                        width: "100%"
                    }}
                >
                    <TextField
                        required
                        type="text"
                        name="name"
                        label="Name"
                        value={formData.name}
                        onChange={handleChange}
                        sx={{ backgroundColor: "whitesmoke", borderRadius: "5px" }}
                    />
                    <TextField
                        required
                        type="email"
                        name="email"
                        label="Email"
                        value={formData.email}
                        onChange={handleChange}
                        sx={{ backgroundColor: "whitesmoke", borderRadius: "5px" }}
                    />
                    <TextField
                        required
                        name="subject"
                        label="Subject"
                        value={formData.subject}
                        onChange={handleChange}
                        sx={{ backgroundColor: "whitesmoke", borderRadius: "5px" }}
                    />
                    <TextField
                        name="describe"
                        label="Describe"
                        multiline
                        rows={4}
                        value={formData.describe}
                        onChange={handleChange}
                        sx={{ backgroundColor: "whitesmoke", borderRadius: "5px" }}
                    />
                    <Button type="submit" style={{ backgroundColor: "#02706b" }} variant="contained" endIcon={<SendIcon />}>
                        Send
                    </Button>
                </Box>
            </div>

            {/* Google Map */}
            <div className="w-full h-80 mt-8">
                <iframe
                    title="Contact Location"
                    className="w-full h-full border-none"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14774.439821838138!2d87.89751525197605!3d22.216924590700877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02eb313d3f65fd%3A0xdbf6d4e363a1bc93!2sKhanchi%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1718302674774!5m2!1sen!2sin"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>
    );
};

export default Contact;
