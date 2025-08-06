import React, { useState, useRef } from "react";
import type { FormEvent } from "react";
import Navbar from "../page-sections/Navbar";
import { Footer } from "../page-sections/Footer";
import Button from "../components/Button";
import { Card, CardContent } from "../components/Card";
import { Input } from "../components/Input";
import { Alert, AlertDescription } from "../components/Alert";
import {
  FiMail,
  FiPhone,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const contactMethods = [
  {
    icon: FiPhone,
    title: "Call Us",
    value: "+91 86005 34655",
    action: "tel:+918600534655",
  },
  {
    icon: FiMail,
    title: "Email",
    value: "reachus@4lotus.com",
    action: "mailto:reachus@4lotus.com",
  },
  {
    icon: FaWhatsapp,
    title: "WhatsApp",
    value: "Text Us Now",
    action: "https://wa.me/+918600534655",
  },
];

const ContactPage: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(
    null,
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(formRef.current);
    formData.append("_captcha", "false");

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/kritikakama8@gmail.com",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        },
      );

      if (res.ok) {
        setSubmitStatus("success");
        formRef.current.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20">
      <Navbar />

      <section className="pt-16 bg-[#1C3A9B] text-center text-white">
        <div className="container mx-auto px-6 py-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl">We’d love to hear from you!</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 max-w-6xl grid lg:grid-cols-2 gap-16">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-2 text-slate-800">
                Send us a message
              </h2>
            </div>

            <Card className="pt-10 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Full Name *
                    </label>
                    <Input name="name" type="text" required className="h-10" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Email Address *
                    </label>
                    <Input
                      name="email"
                      type="email"
                      required
                      className="h-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Phone
                  </label>
                  <Input name="phone" type="tel" className="h-10" />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    City *
                  </label>
                  <Input name="city" type="text" required className="h-10" />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    className="w-full h-24 p-2 border rounded"
                  />
                </div>

                {submitStatus && (
                  <Alert
                    className={
                      submitStatus === "success"
                        ? "border-green-200 bg-green-50"
                        : "border-red-200 bg-red-50"
                    }
                  >
                    {submitStatus === "success" ? (
                      <FiCheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <FiAlertCircle className="h-4 w-4 text-red-600" />
                    )}
                    <AlertDescription className="ml-2">
                      {submitStatus === "success"
                        ? "Your enquiry has been received successfully, the team will revert."
                        : "Error sending message. Please try again."}
                    </AlertDescription>
                  </Alert>
                )}

                <Button
                  btncolor="secondary"
                  btnhover="secondary"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2 bg-cyan-600 text-white rounded"
                >
                  {isSubmitting ? (
                    "Sending…"
                  ) : (
                    <>
                      Send Message <FiSend className="inline ml-2" />
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </form>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-800">Get in touch</h2>
            {contactMethods.map(({ icon: Icon, title, value, action }, idx) => (
              <Card key={idx} className="border-0 bg-cyan-100/30">
                <CardContent className="pt-6 bg-cyan-100/30 flex items-center space-x-4 p-4">
                  <Icon className="h-6 w-6 text-cyan-700" />
                  <div>
                    <a href={action} className="font-semibold">
                      {title}
                    </a>
                    <p className="text-sm text-slate-600">{value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
