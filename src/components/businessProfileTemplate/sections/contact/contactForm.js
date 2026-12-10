"use client";
import { websiteTemplateContactUsApi } from "@/api/businessWebsite/chatWidget/chatWidgetApi";
import { countryOptions } from "@/utils/countryOptions/countryOptions";
import { CheckCircle, Send } from "lucide-react";
import { useState } from "react";

const ContactForm = ({viewMode}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    contact: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [touched, setTouched] = useState({});

  // Validation rules
  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "name":
        if (!value.trim()) {
          error = "Name is required";
        } else if (value.trim().length < 2) {
          error = "Name must be at least 2 characters long";
        } else if (!/^[a-zA-Z\s]*$/.test(value)) {
          error = "Name can only contain letters and spaces";
        }
        break;

      case "email":
        // if (!value.trim()) {
        //   error = "Email is required";
        // }
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = "Please enter a valid email address";
        }
        break;

      case "contact":
        if (!value.trim()) {
          error = "Contact number is required";
        } else if (!/^\d+$/.test(value)) {
          error = "Contact number can only contain digits";
        } else if (value.length < 7) {
          error = "Contact number must be at least 7 digits";
        } else if (value.length > 15) {
          error = "Contact number cannot exceed 15 digits";
        }
        break;

      case "subject":
        // if (!value.trim()) {
        //   error = "Subject is required";
        // } else
        if (value && value.trim().length < 5) {
          error = "Subject must be at least 5 characters long";
        }
        break;

      case "message":
        if (!value.trim()) {
          error = "Message is required";
        } else if (value.trim().length < 10) {
          error = "Message must be at least 10 characters long";
        } else if (value.trim().length > 1000) {
          error = "Message cannot exceed 1000 characters";
        }
        break;

      default:
        break;
    }

    return error;
  };

  // Validate all fields
  const validateForm = () => {
    const newErrors = {};

    Object.keys(formData).forEach((field) => {
      if (field !== "countryCode") {
        // Skip countryCode validation
        const error = validateField(field, formData[field]);
        if (error) {
          newErrors[field] = error;
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle field blur
  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
  };

  // Handle field change
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field] && touched[field]) {
      const error = validateField(field, value);
      setErrors((prev) => ({
        ...prev,
        [field]: error,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched = {};
    Object.keys(formData).forEach((field) => {
      if (field !== "countryCode") {
        allTouched[field] = true;
      }
    });
    setTouched(allTouched);

    // Validate form
    if (!validateForm()) {
      // Scroll to first error
      const firstErrorField = Object.keys(errors)[0];
      if (firstErrorField) {
        const element = document.getElementById(firstErrorField);
        element?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    try {
      setSubmitted(true);

      const messageContent = `
        <div class="text-black" style="font-family: Arial, sans-serif; width: 400px; margin: 0 auto; padding: 12px;">
          <div style="background: #f8fafc; padding: 16px; border-radius: 6px; border-left: 4px solid #3b82f6;">
            <!-- Header -->
            <div style="margin-bottom: 12px;">
              <h3 style="color: #1e40af; margin: 0; font-size: 16px; font-weight: bold;">
                📩 Contact Form
              </h3>
              <p style="color: #6b7280; margin: 2px 0 0 0; font-size: 11px;">
                ${new Date().toLocaleString()}
              </p>
            </div>
          
            <!-- Details -->
            <div style="font-size: 13px; line-height: 1.4;">
              <p style="margin: 6px 0;"><strong>${formData?.name}</strong></p>
              <p style="margin: 4px 0; color: #374151;">
                📞 ${formData?.countryCode} ${formData?.contact}
                ${formData?.email ? `<br>📧 ${formData?.email}` : ""}
              </p>
              <p style="margin: 6px 0;"><strong>${
                formData?.subject
              }</strong></p>
              <div style="background: white; padding: 10px; border-radius: 4px; margin-top: 8px;">
                <p style="margin: 0; color: #4b5563; white-space: pre-wrap; font-size: 13px;">${
                  formData?.message
                }</p>
              </div>
            </div>
          </div>
        </div>
      `;

      const response = await websiteTemplateContactUsApi({
        name: formData?.name,
        contact: formData?.contact,
        countryCode: formData?.countryCode,
        email: formData?.email,
        subdomain: window.location.hostname,
        messageContent: messageContent,
      });

      if (response?.message !== "success") {
        setErrors({ submit: "Failed to send message. Please try again." });
        return;
      }

      setTimeout(() => {
        setSubmitted(false);
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          countryCode: "+91",
          contact: "",
          subject: "",
          message: "",
        });
        setErrors({});
        setTouched({});
      }, 2000);
    } catch (error) {
      console.error("Submission error:", error);
      setErrors({ submit: "Failed to send message. Please try again." });
    }
  };

  // Helper function to check if field has error
  const hasError = (field) => {
    return touched[field] && errors[field];
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Message Sent Successfully!
          </h2>
          <p className="text-gray-600">
           {`Thank you for contacting us. We'll get back to you within 24 hours.`}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden">
      <div className={`${viewMode === "mobile" ? "p-8" : "p-12"}`}>
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Send Us a Message
        </h2>

        {submitted && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
            {`Thank you for your message! We'll get back to you soon.`}
          </div>
        )}

        {errors.submit && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
            {errors.submit}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className={`grid ${viewMode === "mobile" ? "grid-cols-1" : "grid-cols-2"} gap-6`}>
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData?.name}
                onChange={(e) => handleChange("name", e.target.value)}
                onBlur={() => handleBlur("name")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                  hasError("name")
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}
                placeholder="John Doe"
              />
              {hasError("name") && (
                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Your Email
              </label>
              <input
                type="email"
                id="email"
                value={formData?.email}
                onChange={(e) => handleChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                  hasError("email")
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}
                placeholder="john@example.com"
              />
              {hasError("email") && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>
          </div>

          <div className={`grid ${viewMode === "mobile" ? "grid-cols-1" : "grid-cols-2"} gap-6`}>
            {/* Contact Number Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Contact Number *
              </label>
              <div className="flex flex-col">
                <div className="flex">
                  <select
                    name="countryCode"
                    value={formData?.countryCode}
                    onChange={(e) => {
                      setFormData({
                        ...formData,
                        countryCode: e.target.value,
                      });
                    }}
                    className="w-1/3 px-3 py-3 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 border-r-0"
                  >
                    {countryOptions.map((country, index) => (
                      <option
                        key={`${country.code}-${country.country}-${index}`}
                        value={country.code}
                      >
                        {country.code} {country.country}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    id="contact"
                    value={formData?.contact}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 15);
                      handleChange("contact", value);
                    }}
                    onBlur={() => handleBlur("contact")}
                    required
                    placeholder="Enter phone number"
                    className={`flex-1 px-4 py-3 border focus:ring-blue-500 rounded-r-md focus:outline-none focus:ring-2 ${
                      hasError("contact")
                        ? "border-red-500 bg-red-50"
                        : "border-gray-300"
                    }`}
                  />
                </div>
                {hasError("contact") && (
                  <p className="mt-1 text-sm text-red-600">{errors.contact}</p>
                )}
              </div>
            </div>

            {/* Subject Field */}
            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                value={formData?.subject}
                onChange={(e) => handleChange("subject", e.target.value)}
                onBlur={() => handleBlur("subject")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                  hasError("subject")
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}
                placeholder="How can we help you?"
              />
              {hasError("subject") && (
                <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
              )}
            </div>
          </div>

          {/* Message Field */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Message *
            </label>
            <textarea
              id="message"
              required
              rows={6}
              value={formData?.message}
              onChange={(e) => handleChange("message", e.target.value)}
              onBlur={() => handleBlur("message")}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none ${
                hasError("message")
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300"
              }`}
              placeholder="Tell us more about your inquiry..."
            />
            <div className="flex justify-between mt-1">
              {hasError("message") && (
                <p className="text-sm text-red-600">{errors.message}</p>
              )}
              <p
                className={`text-sm ml-auto ${
                  formData?.message.length > 1000
                    ? "text-red-600"
                    : "text-gray-500"
                }`}
              >
                {formData?.message.length}/1000
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitted}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2 shadow-md hover:shadow-lg disabled:cursor-not-allowed"
          >
            <span>{submitted ? "Sending..." : "Send Message"}</span>
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
