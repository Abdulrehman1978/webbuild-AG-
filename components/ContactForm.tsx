"use client";

import { useState } from "react";
import { submitContactForm } from "@/app/contact/actions";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    service: "GST Services",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const services = [
    "GST Services",
    "Income Tax Services",
    "Accounting & Bookkeeping",
    "Startup Advisory",
    "Export Business Consulting",
    "Finance & Loan Assistance",
    "Other Consultancy",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);

    // Simple validation checks
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setError("Please fill out all required fields.");
      setLoading(false);
      return;
    }

    try {
      const res = await submitContactForm(formData);
      if (res.success) {
        setSuccess(res.message);
        // Clear form
        setFormData({
          name: "",
          email: "",
          phone: "",
          businessName: "",
          service: "GST Services",
          message: "",
        });
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-slate/40 border border-gold/15 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-xl">
      <h3 className="font-serif-brand text-xl font-bold text-white mb-6">
        Send a Message
      </h3>

      {success && (
        <div className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 flex gap-3 items-start text-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 flex gap-3 items-start text-sm animate-fade-in">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Name & Email Group */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-xs uppercase text-silver tracking-wider font-semibold">
              Full Name <span className="text-gold">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Dharmendra Kohli"
              required
              className="bg-navy border border-gold/15 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-silver/30"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs uppercase text-silver tracking-wider font-semibold">
              Email Address <span className="text-gold">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. kohlisanjay@gmail.com"
              required
              className="bg-navy border border-gold/15 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-silver/30"
            />
          </div>
        </div>

        {/* Phone & Business Name Group */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-xs uppercase text-silver tracking-wider font-semibold">
              Phone Number <span className="text-gold">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. +91 9324264948"
              required
              className="bg-navy border border-gold/15 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-silver/30"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="businessName" className="text-xs uppercase text-silver tracking-wider font-semibold">
              Business Name <span className="text-silver/40">(Optional)</span>
            </label>
            <input
              type="text"
              id="businessName"
              name="businessName"
              value={formData.businessName}
              onChange={handleChange}
              placeholder="e.g. Sanjay Motors Vashi"
              className="bg-navy border border-gold/15 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-silver/30"
            />
          </div>
        </div>

        {/* Services Select Dropdown */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="service" className="text-xs uppercase text-silver tracking-wider font-semibold">
            Select Service
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="bg-navy border border-gold/15 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-gold transition-colors duration-300 cursor-pointer"
          >
            {services.map((svc) => (
              <option key={svc} value={svc} className="bg-navy text-white">
                {svc}
              </option>
            ))}
          </select>
        </div>

        {/* Message Textarea */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-xs uppercase text-silver tracking-wider font-semibold">
            Your Inquiry Details <span className="text-gold">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your requirements (e.g. need new GST registration, ITR computation, etc.)"
            required
            className="bg-navy border border-gold/15 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-gold transition-colors duration-300 resize-none placeholder:text-silver/30"
          />
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full bg-gold hover:bg-gold-hover text-navy font-bold py-3 rounded-lg border border-gold shadow-[0_4px_14px_rgba(201,168,76,0.25)] flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Submission...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Consultation Request</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
