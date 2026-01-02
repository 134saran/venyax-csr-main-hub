import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    organization: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    const phoneNumber = "919962245383"; // +91 9962245383

    const whatsappMessage = `
Hello VenyaX Bhoomi,

Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Organization: ${formData.organization}

Message:
${formData.message}
    `;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(url, "_blank");
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-earth-forest text-primary-foreground relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-primary blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary-foreground/10 rounded-full text-sm font-medium mb-4">
              Get In Touch
            </span>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Partner With Us for{" "}
              <span className="text-accent">Sustainable Impact</span>
            </h2>

            <p className="text-primary-foreground/80 text-lg mb-8">
              Reach out to us to collaborate, partner, or learn more about our
              initiatives.
            </p>

            <div className="space-y-4">
              <InfoItem icon={<Mail />} label="Email" value="contact@venyaxbhoomi.org" />
              <InfoItem icon={<Phone />} label="Call Us" value="+91 9962245383" />
              <InfoItem
                icon={<MapPin />}
                label="Visit Us"
                value="Plot No. 10, F-1, 15 Floor, 1st Street, Vinayaga Nagar, Thoraipakkam, Chennai-600097"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-2xl p-6 lg:p-8">
              <form onSubmit={sendToWhatsApp} className="space-y-5">

                <div className="grid sm:grid-cols-2 gap-5">
                  <Input name="firstName" label="First Name" onChange={handleChange} />
                  <Input name="lastName" label="Last Name" onChange={handleChange} />
                </div>

                <Input
                  name="email"
                  type="email"
                  label="Email"
                  onChange={handleChange}
                />

                <Input
                  name="organization"
                  label="Organization"
                  onChange={handleChange}
                />

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg focus:outline-none focus:border-accent"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  Send Message
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* Small reusable components */

function Input({
  label,
  name,
  type = "text",
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">{label}</label>
      <input
        name={name}
        type={type}
        onChange={onChange}
        className="w-full px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg focus:outline-none focus:border-accent"
      />
    </div>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="p-3 bg-primary-foreground/10 rounded-lg">{icon}</div>
      <div>
        <p className="text-sm text-primary-foreground/60">{label}</p>
        <p className="font-medium break-words">{value}</p>
      </div>
    </div>
  );
}
