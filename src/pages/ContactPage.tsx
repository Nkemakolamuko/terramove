import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui";
import { Button } from "@/components/ui/Button";
import { HERO_IMAGES } from "@/assets/images";
import { buildWhatsAppUrl, openWhatsApp, cn } from "@/lib/utils";

const CONTACT_DETAILS = [
  {
    icon: MapPin,
    label: "Location",
    value: "Kigali, Rwanda",
    href: "https://maps.google.com/?q=Kigali,Rwanda",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+250 798 776 416",
    href: "tel:+250798776416",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@terramovetours.rw",
    href: "mailto:info@terramovetours.rw",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 1 hour (business hours)",
    href: undefined,
  },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message from form data and redirect
    const msg = `Hello TerraMove Tours,

My name is ${form.name}.
Email: ${form.email}${form.phone ? `\nPhone: ${form.phone}` : ""}${form.subject ? `\nSubject: ${form.subject}` : ""}

${form.message}

Looking forward to hearing from you.`;

    openWhatsApp(msg);
    setSubmitted(true);
    setForm(INITIAL_FORM);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const directWhatsApp = buildWhatsAppUrl(
    "Hello TerraMove Tours, I would like to inquire about a tour. Can you help me?",
  );

  const isValid = form.name.trim() && form.message.trim();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in Touch"
        subtitle="We respond to every inquiry personally. Send us a message and we will get back to you promptly."
        image={HERO_IMAGES.slide2}
      />

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left: Contact info + WhatsApp */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl text-forest-900 mb-4">
                We Are Here to Help
              </h2>
              <p className="font-body text-sm text-stone-500 leading-relaxed">
                Whether you have a specific tour in mind or are starting from
                scratch, our team is ready to help you plan the perfect Rwanda
                experience. Reach out through any channel below.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-5">
              {CONTACT_DETAILS.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div className="flex items-start gap-4 p-4 rounded-2xl border border-stone-100 hover:border-forest-200 hover:bg-forest-50/50 transition-all duration-200">
                    <div className="w-10 h-10 rounded-xl bg-forest-50 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-forest-600" />
                    </div>
                    <div>
                      <div className="font-body text-xs text-stone-400 mb-0.5">
                        {item.label}
                      </div>
                      <div className="font-body text-sm font-medium text-forest-800">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={item.label}>{inner}</div>
                );
              })}
            </div>

            {/* WhatsApp highlight */}
            <div className="bg-[#f0fdf4] rounded-2xl p-6 border border-[#bbf7d0]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white fill-white stroke-none" />
                </div>
                <h4 className="font-body font-semibold text-forest-900">
                  Fastest Response
                </h4>
              </div>
              <p className="font-body text-sm text-stone-500 mb-4 leading-relaxed">
                For the quickest reply, reach us directly on WhatsApp. Our team
                monitors messages throughout the day.
              </p>
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="whatsapp" size="md" className="w-full gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Open WhatsApp Chat
                </Button>
              </a>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-card p-8 md:p-10">
              <h3 className="font-heading text-xl text-forest-900 mb-1">
                Send Us a Message
              </h3>
              <p className="font-body text-xs text-stone-400 mb-7">
                Submitting this form will open WhatsApp with your message
                pre-filled for a seamless conversation.
              </p>

              {submitted && (
                <div className="flex items-center gap-3 bg-teal-50 border border-teal-200 rounded-xl p-4 mb-6">
                  <CheckCircle2 className="w-5 h-5 text-teal-500 flex-shrink-0" />
                  <p className="font-body text-sm text-teal-700">
                    Opening WhatsApp with your message. We look forward to
                    hearing from you.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-body text-xs font-medium text-stone-600 mb-1.5">
                      Your Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Jane Doe"
                      required
                      className="w-full font-body text-sm border border-stone-200 rounded-xl px-4 py-3 text-stone-800 placeholder-stone-300 focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-xs font-medium text-stone-600 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full font-body text-sm border border-stone-200 rounded-xl px-4 py-3 text-stone-800 placeholder-stone-300 focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-body text-xs font-medium text-stone-600 mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 555 000 0000"
                      className="w-full font-body text-sm border border-stone-200 rounded-xl px-4 py-3 text-stone-800 placeholder-stone-300 focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-xs font-medium text-stone-600 mb-1.5">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full font-body text-sm border border-stone-200 rounded-xl px-4 py-3 text-stone-700 focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-colors bg-white"
                    >
                      <option value="">Select a topic</option>
                      <option value="Gorilla Trekking">Gorilla Trekking</option>
                      <option value="Tour Packages">Tour Packages</option>
                      <option value="Custom Itinerary">Custom Itinerary</option>
                      <option value="Airport Transfer">Airport Transfer</option>
                      <option value="Group Booking">Group Booking</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-body text-xs font-medium text-stone-600 mb-1.5">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your trip — dates, group size, interests, budget range, or any questions you have..."
                    className="w-full font-body text-sm border border-stone-200 rounded-xl px-4 py-3 text-stone-800 placeholder-stone-300 focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-colors resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full gap-2"
                  disabled={!isValid}
                >
                  <Send className="w-4 h-4" />
                  Send via WhatsApp
                </Button>
              </form>
            </div>
          </div>
        </div>
      </Section>

      {/* Map placeholder */}
      <section className="h-80 bg-stone-100 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-10 h-10 text-forest-300 mx-auto mb-3" />
            <p className="font-body text-sm text-stone-400">Kigali, Rwanda</p>
            <a
              href="https://maps.google.com/?q=Kigali,Rwanda"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs text-forest-600 underline underline-offset-4 mt-1 inline-block hover:text-forest-800"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
        {/* TODO: Replace with an embedded Google Map iframe when the embed key is available */}
        {/*
        <iframe
          src="https://maps.google.com/maps?q=Kigali,Rwanda&output=embed"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          title="TerraMove Tours location"
        />
        */}
      </section>
    </>
  );
}
