import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa";

const ContactUsPage = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Message Sent Successfully 🚀");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="w-full min-h-screen text-black font-mono">

      {/* ---------- HEADER ---------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14 md:py-16 border-b border-gray-300">

        <div className="flex items-center gap-3 mb-4">

          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 hover:bg-gray-100 active:scale-95 transition shrink-0">
            <FaChevronLeft className="text-sm sm:text-base" />
          </button>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Contact Us
          </h1>

        </div>

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed">
          Have questions about our products or need support? Reach out to us. Our team is here to help you 24/7.
        </p>

      </div>

      {/* ---------- CONTENT SECTION ---------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 grid md:grid-cols-2 gap-10 sm:gap-12 lg:gap-16">

        {/* LEFT SIDE */}
        <div className="space-y-8">

          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-2">Customer Support</h2>
            <p className="text-gray-600 text-sm sm:text-base">support@gaminggear.com</p>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-2">Phone</h2>
            <p className="text-gray-600 text-sm sm:text-base">+91 98765 43210</p>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-2">Address</h2>
            <p className="text-gray-600 text-sm sm:text-base">21 Tech Park Avenue, Innovation City, India</p>
          </div>

        </div>

        {/* RIGHT SIDE FORM */}
        <form onSubmit={handleSubmit} className="bg-gray-100 p-6 sm:p-8 md:p-10 rounded-2xl space-y-5 sm:space-y-6">

          <div>
            <label className="block mb-2 text-xs sm:text-sm px-1 sm:px-2">Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter your name" className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black text-sm sm:text-base" />
          </div>

          <div>
            <label className="block mb-2 text-xs sm:text-sm px-1 sm:px-2">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Enter your email" className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black text-sm sm:text-base" />
          </div>

          <div>
            <label className="block mb-2 text-xs sm:text-sm px-1 sm:px-2">Message</label>
            <textarea name="message" value={formData.message} onChange={handleChange} required rows="4" placeholder="Write your message..." className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black resize-none text-sm sm:text-base"></textarea>
          </div>

          <button type="submit" className="w-full py-2.5 sm:py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition text-sm sm:text-base">
            Send Message
          </button>

        </form>

      </div>

    </div>
  );
};

export default ContactUsPage;