
import React, { useEffect, useState } from "react";
import axios from "axios";
const Home = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const services = [
    {
      number: "01",
      title: "Import & Export",
      description:
        "Connecting markets through reliable international trading and business partnerships.",
    },
    {
      number: "02",
      title: "Wholesale Trading",
      description:
        "Supplying quality products and building long-term relationships with our customers.",
    },
    {
      number: "03",
      title: "Business Solutions",
      description:
        "Professional trading services focused on quality, trust, and customer satisfaction.",
    },
  ];

  // Modal keyboard and scroll handling
  useEffect(() => {
    if (!contactOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape" && !loading) {
        setContactOpen(false);
      }
    };

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [contactOpen, loading]);

  // Open modal
  const openContact = () => {
    setStatus("");
    setContactOpen(true);
  };

  // Close modal
  const closeContact = () => {
    if (loading) return;
    setContactOpen(false);
  };

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setStatus("");
  };

  // Submit contact form




const handleSubmit = async (e) => {
  e.preventDefault();

  if (loading) return;

  const apiUrl = import.meta.env.VITE_ENDPOINT?.replace(/\/+$/, "");

  if (!apiUrl) {
    console.error("VITE_ENDPOINT is missing.");
    setStatus("error");
    return;
  }

  const payload = {
    name: form.name.trim(),
    email: form.email.trim(),
    subject: form.subject.trim(),
    message: form.message.trim(),
  };

  if (!payload.name || !payload.email || !payload.subject || !payload.message) {
    setStatus("error");
    return;
  }

  setLoading(true);
  setStatus("");

  try {
    const response = await axios.post(
      `${apiUrl}/api/sendemail`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 125000,
      }
    );

    if (response.data?.success !== true) {
      throw new Error(
        response.data?.message || "The server could not send your message."
      );
    }

    setStatus("success");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

  } catch (error) {
    console.error("CONTACT FORM DEBUG:", {
      message: error.message,
      code: error.code,
      status: error.response?.status,
      response: error.response?.data,
      url: `${apiUrl}/api/sendemail`,
    });

    setStatus("error");

  } finally {
    setLoading(false);
  }
};




  return (
    <main
      className="fixed inset-0 z-40 h-dvh w-full overflow-x-hidden overflow-y-auto bg-[#080a0d] text-white"
      style={{ WebkitOverflowScrolling: "touch", overscrollBehaviorY: "contain" }}
    >

      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-[#c69a45]/20 bg-[#080a0d]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">

          <a href="#" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Ramoz Paiwand Logo"
              className="h-12 w-12 shrink-0 object-contain sm:h-16 sm:w-16"
            />
            <div>
              <h2 className="text-lg font-semibold tracking-[0.15em] text-[#e5bd69]">
                RAMOZ PAIWAND
              </h2>
              <p className="text-[10px] tracking-[0.35em] text-gray-400">
                TRADING COMPANY
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-9 text-sm text-gray-300 md:flex">
            <a href="#" className="transition hover:text-[#e5bd69]">Home</a>
            <a href="#about" className="transition hover:text-[#e5bd69]">About Us</a>
            <a href="#services" className="transition hover:text-[#e5bd69]">Services</a>
            <button
              onClick={openContact}
              className="transition hover:text-[#e5bd69]"
            >
              Contact
            </button>
          </div>

          <button
            onClick={openContact}
            className="rounded-full border border-[#c69a45] px-5 py-2.5 text-sm text-[#e5bd69] transition hover:bg-[#c69a45] hover:text-black"
          >
            Get In Touch
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="relative flex min-h-[calc(100dvh-76px)] w-full items-center overflow-hidden py-10 sm:min-h-[calc(100dvh-96px)] sm:py-12">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(174,126,42,0.15),transparent_55%)]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-12 md:grid-cols-2 lg:gap-12 lg:py-16">

          <div>
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.4em] text-[#d4ad61]">
              Welcome to Ramoz Paiwand
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Building Trust.
              <span className="mt-2 block text-[#d4ad61]">
                Connecting Markets.
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-gray-400 sm:mt-7 sm:text-lg sm:leading-8">
              Your trusted partner in trading and business.
              We believe in quality, integrity, and building
              lasting relationships through excellence.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#services"
                className="rounded-md bg-gradient-to-r from-[#a87929] to-[#e5bd69] px-8 py-4 font-semibold text-black transition hover:brightness-110"
              >
                Explore Our Services
              </a>

              <a
                href="#about"
                className="rounded-md border border-white/20 px-8 py-4 text-white transition hover:border-[#d4ad61] hover:text-[#e5bd69]"
              >
                Discover More
              </a>
            </div>
          </div>

          {/* Brand Logo */}
          <div className="relative flex items-center justify-center">
            <div className="absolute h-[380px] w-[380px] rounded-full bg-[#c69a45]/10 blur-[100px]" />

            <img
              src="/logo.png"
              alt="Ramoz Paiwand Trading Company"
              className="relative w-full max-w-[280px] object-contain drop-shadow-[0_15px_35px_rgba(198,154,69,0.15)] sm:max-w-[380px] lg:max-w-[480px]"
            />
          </div>
        </div>
      </section>

      {/* Gold Divider */}
      <div className="mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-[#c69a45]/70 to-transparent" />

      {/* About */}
      <section id="about" className="mx-auto flex min-h-dvh w-full max-w-7xl scroll-mt-20 flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#d4ad61]">
            Who We Are
          </p>

          <h2 className="mt-5 text-4xl font-bold md:text-5xl">
            Excellence in Every <span className="text-[#d4ad61]">Trade</span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-gray-400">
            Ramoz Paiwand Trading Company is committed to
            creating valuable business connections and
            delivering dependable trading solutions.
            Our foundation is built on trust, transparency,
            professionalism, and long-term partnerships.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            ["Trust", "We believe strong business relationships begin with trust."],
            ["Quality", "We focus on delivering value and maintaining high standards."],
            ["Commitment", "We are dedicated to lasting partnerships and customer satisfaction."],
          ].map(([title, description]) => (
            <div
              key={title}
              className="rounded-xl border border-[#c69a45]/20 bg-[#111419] p-9 text-center transition duration-300 hover:-translate-y-2 hover:border-[#c69a45]/70"
            >
              <div className="mx-auto mb-6 h-1 w-12 bg-[#c69a45]" />
              <h3 className="text-2xl font-semibold text-[#e5bd69]">
                {title}
              </h3>
              <p className="mt-4 leading-7 text-gray-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="flex min-h-dvh w-full scroll-mt-20 flex-col justify-center border-y border-white/5 bg-[#0d1015] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">

          <div className="mb-16 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#d4ad61]">
              What We Do
            </p>
            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Our <span className="text-[#d4ad61]">Services</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="group rounded-xl border border-white/10 bg-[#111419] p-9 transition duration-300 hover:border-[#c69a45]/60"
              >
                <span className="text-4xl font-light text-[#c69a45]/60">
                  {service.number}
                </span>

                <h3 className="mt-8 text-2xl font-semibold transition group-hover:text-[#e5bd69]">
                  {service.title}
                </h3>

                <p className="mt-5 leading-7 text-gray-400">
                  {service.description}
                </p>

                <div className="mt-8 h-px w-12 bg-[#c69a45] transition-all group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="mx-auto flex min-h-dvh w-full max-w-7xl scroll-mt-20 flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="rounded-2xl border border-[#c69a45]/30 bg-gradient-to-br from-[#191711] to-[#0d1015] px-5 py-10 text-center sm:px-8 sm:py-14 md:px-16 md:py-16">

          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#d4ad61]">
            Let's Work Together
          </p>

          <h2 className="mt-5 text-4xl font-bold md:text-5xl">
            Let's Build Something <span className="text-[#d4ad61]">Great.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
            Looking for a reliable trading partner?
            Connect with Ramoz Paiwand Trading Company
            and let's explore new opportunities together.
          </p>

          <button
            onClick={openContact}
            className="mt-9 rounded-md bg-gradient-to-r from-[#a87929] to-[#e5bd69] px-9 py-4 font-semibold text-black transition hover:brightness-110"
          >
            Contact Us
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#c69a45]/20 bg-[#060709] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-12 w-12 object-contain"
            />
            <div>
              <p className="font-semibold tracking-widest text-[#e5bd69]">
                RAMOZ PAIWAND
              </p>
              <p className="text-[9px] tracking-[0.3em] text-gray-500">
                TRADING COMPANY
              </p>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Ramoz Paiwand Trading Company.
            All rights reserved.
          </p>

        </div>
      </footer>

      {/* =========================================
          CONTACT MODAL - INSIDE HOME COMPONENT
      ========================================= */}

      {contactOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto overscroll-contain bg-black/80 p-2 backdrop-blur-md sm:items-center sm:p-6"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !loading
            ) {
              closeContact();
            }
          }}
        >
          <div className="relative my-auto max-h-[96dvh] w-full max-w-5xl overflow-x-hidden overflow-y-auto overscroll-contain rounded-2xl border border-[#c69a45]/40 bg-[#0d1015] shadow-[0_20px_80px_rgba(0,0,0,0.7)] sm:max-h-[92vh]">

            {/* Close Button */}
            <button
              type="button"
              onClick={closeContact}
              disabled={loading}
              aria-label="Close contact form"
              className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-2xl text-gray-300 transition hover:border-[#c69a45] hover:text-[#e5bd69]"
            >
              &times;
            </button>

            <div className="grid md:grid-cols-5">

              {/* LEFT PANEL */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#302411] via-[#19160f] to-[#101114] p-8 text-white md:col-span-2 md:p-10">

                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#c69a45]/10 blur-3xl" />

                <div className="relative">

                  <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#e5bd69]">
                    Ramoz Paiwand
                  </p>

                  <h2 className="mt-5 text-3xl font-bold leading-tight">
                    Get In <span className="text-[#e5bd69]">Touch</span>
                  </h2>

                  <p className="mt-5 leading-7 text-gray-400">
                    We would love to hear from you. Send us your
                    questions, business inquiries, or partnership
                    proposals. Our team will be happy to assist you.
                  </p>

                  <div className="mt-12 space-y-7">

                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#c69a45]/30 bg-[#c69a45]/10 text-xl text-[#e5bd69]">
                        ✉
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Email</p>
                        <p className="font-medium text-white">
                          Business Inquiries
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#c69a45]/30 bg-[#c69a45]/10 text-xl text-[#e5bd69]">
                        ◈
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Company</p>
                        <p className="font-medium text-white">
                          Trading Company
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#c69a45]/30 bg-[#c69a45]/10 text-xl text-[#e5bd69]">
                        ◷
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Response</p>
                        <p className="font-medium text-white">
                          We value your inquiry
                        </p>
                      </div>
                    </div>

                  </div>

                  <div className="mt-12 border-t border-[#c69a45]/20 pt-6">
                    <p className="text-sm tracking-widest text-[#e5bd69]">
                      RAMOZ PAIWAND
                    </p>
                    <p className="mt-1 text-[10px] tracking-[0.3em] text-gray-500">
                      TRADING COMPANY
                    </p>
                  </div>

                </div>
              </div>

              {/* RIGHT PANEL - FORM */}
              <div className="p-7 md:col-span-3 md:p-10">

                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c69a45]">
                  Send Us a Message
                </p>

                <h3 className="mt-3 text-3xl font-bold text-white">
                  Let's Talk Business
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Fill out the form below and we'll get back to you.
                </p>

                {status === "success" ? (

                  /* SUCCESS MESSAGE */
                  <div className="mt-10 rounded-xl border border-green-500/30 bg-green-500/10 p-8 text-center">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-green-500/30 bg-green-500/10 text-3xl text-green-400">
                      ✓
                    </div>

                    <h4 className="mt-5 text-xl font-semibold text-white">
                      Message Sent Successfully!
                    </h4>

                    <p className="mt-3 text-sm text-gray-400">
                      Thank you for contacting Ramoz Paiwand.
                      We appreciate your interest.
                    </p>

                    <button
                      onClick={closeContact}
                      className="mt-7 rounded-lg bg-gradient-to-r from-[#a87929] to-[#e5bd69] px-8 py-3 font-semibold text-black"
                    >
                      Close
                    </button>

                  </div>

                ) : (

                  /* CONTACT FORM */
                  <form
                    onSubmit={handleSubmit}
                    className="mt-8 space-y-5"
                  >

                    {/* Name and Email */}
                    <div className="grid gap-5 sm:grid-cols-2">

                      <div>
                        <label className="mb-2 block text-sm text-gray-300">
                          Full Name *
                        </label>

                        <input
                          required
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full rounded-lg border border-white/10 bg-[#171b21] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#c69a45]"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm text-gray-300">
                          Email Address *
                        </label>

                        <input
                          required
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className="w-full rounded-lg border border-white/10 bg-[#171b21] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#c69a45]"
                        />
                      </div>

                    </div>

                    {/* Subject */}
                    <div>
                      <label className="mb-2 block text-sm text-gray-300">
                        Subject *
                      </label>

                      <input
                        required
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="What would you like to discuss?"
                        className="w-full rounded-lg border border-white/10 bg-[#171b21] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#c69a45]"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="mb-2 block text-sm text-gray-300">
                        Your Message *
                      </label>

                      <textarea
                        required
                        rows={5}
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Write your message here..."
                        className="w-full resize-none rounded-lg border border-white/10 bg-[#171b21] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#c69a45]"
                      />
                    </div>

                    {/* Error */}
                    {status === "error" && (
                      <p role="alert" className="text-sm text-red-400">
                        Something went wrong. Please try again.
                      </p>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#a87929] to-[#e5bd69] font-bold text-black shadow-lg shadow-[#c69a45]/10 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <span className="h-5 w-5 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                          Sending...
                        </>
                      ) : (
                        "➤ Send Message"
                      )}
                    </button>

                    <p className="text-center text-xs text-gray-500">
                      Your information will only be used to respond to your inquiry.
                    </p>

                  </form>
                )}

              </div>
            </div>
          </div>
        </div>
      )}

    </main>
  );
};

export default Home;
