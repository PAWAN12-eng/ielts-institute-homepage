import React, { useState, useRef } from "react";
import { Send, CheckCircle, XCircle } from "lucide-react"; // Using lucide-react for consistent, modern icons
import { motion } from "framer-motion";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    // State for managing submission status: 'success', 'error', 'loading', or ''
    const [status, setStatus] = useState({ state: '', message: '' }); 

    const formRef = useRef();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (status.state) setStatus({ state: '', message: '' }); // Clear status on user input
    };

    // Simulated form submission (replaces emailjs logic)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ state: 'loading', message: 'Sending message...' });

        // --- Simulated Submission Logic ---
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Simulate success
            setStatus({ state: 'success', message: 'Thank you! Your inquiry has been successfully sent. We will respond within 24 hours.' });
            setFormData({ name: "", email: "", message: "" });
        } catch (error) {
             // Simulate error
             setStatus({ state: 'error', message: 'Submission failed. Please check your network connection and try again.' });
             console.error("Simulated Form Submission Error:", error);
        }
    };

    // Determines button state and content based on submission status
    let buttonContent;
    if (status.state === 'loading') {
        buttonContent = (
            <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
            </>
        );
    } else {
        buttonContent = (
            <>
                <Send className="w-5 h-5" />
                Enroll or Ask a Question
            </>
        );
    }
    
    // Status message component for success/error alerts (replaces window.alert)
    const StatusMessage = () => {
        if (!status.state || status.state === 'loading') return null;

        const isSuccess = status.state === 'success';
        const icon = isSuccess ? <CheckCircle className="w-5 h-5 mr-2" /> : <XCircle className="w-5 h-5 mr-2" />;
        const bgColor = isSuccess ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700';

        return (
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-center p-4 rounded-xl border mb-6 ${bgColor}`}
            >
                {icon}
                <p className="font-medium text-sm">{status.message}</p>
            </motion.div>
        );
    };


    return (
        <section id="contact" className="py-20 sm:py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <motion.div
                    className="text-center mb-12 lg:mb-16"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <h2 className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-2">
                        Ready to Start?
                    </h2>
                    <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                        Get Your <span className="text-indigo-600">Free Assessment</span> Today
                    </h3>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                        Fill out the form below to connect with an IELTS advisor and get personalized study recommendations.
                    </p>
                </motion.div>

                {/* Form Container */}
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="bg-white p-6 sm:p-10 rounded-3xl shadow-2xl border border-indigo-100"
                >
                    <StatusMessage />

                    <form
                        ref={formRef}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >
                        {/* Name Input */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="e.g., Jane Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-150"
                            />
                        </div>

                        {/* Email Input */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="e.g., jane@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-150"
                            />
                        </div>

                        {/* Message Input */}
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Your Goal or Question</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                placeholder="e.g., I need a Band 7.0 for my visa application. Where should I start?"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-150"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={status.state === 'loading'}
                            className="flex items-center justify-center gap-3 bg-teal-500 text-white px-8 py-4 rounded-xl hover:bg-teal-600 transition-all duration-300 shadow-lg font-semibold w-full disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {buttonContent}
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
