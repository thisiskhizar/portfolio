"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, do nothing
    console.log("Form submitted:", formData);
    alert("Form submitted (but does nothing)!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="mb-24 scroll-mt-24">
      <ScrollReveal>
        <div className="max-w-lg space-y-8">
          <p className="text-muted-foreground leading-relaxed">
            I'm always open to new opportunities and interesting projects.
            Whether you have a question, want to collaborate, or just want to
            say hi — feel free to reach out and I'll get back to you as soon as
            I can!
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="text-foreground text-sm mb-1.5 block"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                placeholder="Your name"
                className="w-full bg-secondary border border-border text-foreground placeholder:text-muted-foreground px-3 py-2 rounded focus:border-primary focus:ring focus:ring-primary/30"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="text-foreground text-sm mb-1.5 block"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                className="w-full bg-secondary border border-border text-foreground placeholder:text-muted-foreground px-3 py-2 rounded focus:border-primary focus:ring focus:ring-primary/30"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="text-foreground text-sm mb-1.5 block"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Your message..."
                rows={5}
                className="w-full bg-secondary border border-border text-foreground placeholder:text-muted-foreground px-3 py-2 rounded focus:border-primary focus:ring focus:ring-primary/30"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6 py-2 rounded"
            >
              Send Message
            </button>
          </form>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default ContactSection;
