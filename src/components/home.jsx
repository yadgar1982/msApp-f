
import React from "react";

const Home = () => {
  const handleLogin = () => {
    window.location.href = "/app";
  };

  const handleTraining = () => {
    window.location.href = "/training";
  };

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-[#06101f] text-white">

      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] animate-pulse rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="absolute -bottom-40 -left-40 h-[550px] w-[550px] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[120px]" />

        <div className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-20 border-b border-blue-400/10 bg-[#06101f]/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-8xl items-center justify-between px-5 py-4 sm:px-8">

          <a href="/" className="flex items-center gap-3">
            <img
              src="/assets/logo.png"
              alt="Yadgar Money Services"
              className="h-12 w-28 object-contain"
            />

            <div className="border-l border-blue-400/20 pl-3">
              <h1 className="text-lg font-bold tracking-wider text-white sm:text-xl">
                YADGAR
              </h1>
              <p className="text-[9px] tracking-[0.3em] text-blue-400">
                MONEY SERVICES
              </p>
            </div>
          </a>

          <button
            onClick={handleLogin}
            className="rounded-lg border border-blue-400/30 bg-blue-500/10 px-6 py-2.5 text-sm font-semibold text-blue-300 transition duration-300 hover:border-blue-400 hover:bg-blue-500 hover:text-white hover:shadow-lg hover:shadow-blue-500/30"
          >
            Login <span className="ml-1">→</span>
          </button>

        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-1 items-center px-5 py-14 sm:px-8 lg:py-10">

        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-16">

          {/* Left content */}
          <div className="text-center md:text-left">

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
              </span>

              <span className="text-[10px] font-semibold tracking-[0.2em] text-blue-300 sm:text-xs">
                SMART FINANCIAL MANAGEMENT
              </span>
            </div>

            <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Welcome to

              <span className="mt-3 block bg-gradient-to-r from-blue-300 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Yadgar Money Services
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg md:mx-0">
              Your complete financial management platform.
              Manage customer accounts, transactions, currencies,
              balances, and business operations through one
              secure and intelligent system.
            </p>

            {/* Action buttons */}
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">

              {/* Login */}
              <button
                onClick={handleLogin}
                className="group flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-bold text-white shadow-xl shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-blue-500/40"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    <path d="m10 17 5-5-5-5" />
                    <path d="M15 12H3" />
                  </svg>
                </span>

                Login to Application

                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>

              {/* Training */}
              <button
                onClick={handleTraining}
                className="group flex items-center justify-center gap-3 rounded-xl border border-cyan-400/30 bg-cyan-400/5 px-8 py-4 font-semibold text-cyan-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:bg-cyan-400/15 hover:shadow-lg hover:shadow-cyan-500/10"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="m10 8 6 4-6 4V8z" />
                  </svg>
                </span>

                Application Training

                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>

            </div>

            {/* Features */}
            <div className="mt-12 grid grid-cols-3 gap-3 border-t border-blue-400/10 pt-8 text-left sm:gap-6">

              {[
                ["01", "Secure", "Account Access"],
                ["02", "Reliable", "Transactions"],
                ["03", "Efficient", "Management"],
              ].map(([number, title, description]) => (
                <div key={number}>
                  <p className="text-xs font-bold text-blue-400">
                    {number}
                  </p>
                  <p className="mt-2 text-sm font-bold text-white">
                    {title}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                    {description}
                  </p>
                </div>
              ))}

            </div>

          </div>

          {/* Right logo presentation */}
          <div className="relative flex items-center justify-center py-8">

            {/* Outer animated rings */}
            <div className="absolute h-[290px] w-[290px] animate-[spin_35s_linear_infinite] rounded-full border border-dashed border-blue-400/20 sm:h-[430px] sm:w-[430px]" />

            <div className="absolute h-[250px] w-[250px] rounded-full border border-cyan-400/10 sm:h-[370px] sm:w-[370px]" />

            <div className="absolute h-[300px] w-[300px] rounded-full bg-blue-500/15 blur-[90px] sm:h-[400px] sm:w-[400px]" />

            {/* Main logo container */}
            <div className="relative flex h-[280px] w-[280px] items-center justify-center rounded-full border border-blue-400/20 bg-gradient-to-br from-[#102440] via-[#0b1930] to-[#07101e] shadow-[0_0_80px_rgba(37,99,235,0.15)] sm:h-[390px] sm:w-[390px]">

              <div className="absolute inset-5 rounded-full border border-blue-400/10" />

              <div className="absolute inset-10 rounded-full border border-cyan-400/10" />

              <img
                src="/assets/logo.png"
                alt="Yadgar Money Services Logo"
                className="relative z-10 max-h-[65%] max-w-[70%] object-contain drop-shadow-[0_0_35px_rgba(59,130,246,0.3)]"
              />

            </div>

            {/* Floating information cards */}
            <div className="absolute -left-1 top-10 rounded-xl border border-blue-400/20 bg-[#101f35]/90 p-3 shadow-xl backdrop-blur-xl sm:left-0 sm:top-16 sm:p-4">
              <p className="text-[9px] tracking-widest text-slate-400">
                PLATFORM
              </p>
              <p className="mt-1 text-xs font-bold text-cyan-300 sm:text-sm">
                Financial System
              </p>
            </div>

            <div className="absolute -right-1 bottom-10 rounded-xl border border-cyan-400/20 bg-[#101f35]/90 p-3 shadow-xl backdrop-blur-xl sm:right-0 sm:bottom-16 sm:p-4">
              <p className="text-[9px] tracking-widest text-slate-400">
                EXPERIENCE
              </p>
              <p className="mt-1 text-xs font-bold text-blue-300 sm:text-sm">
                Smart & Efficient
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-blue-400/10 bg-[#040b15]/90 px-5 py-6 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">

          <p className="text-center text-xs text-slate-500">
            © {new Date().getFullYear()} Yadgar Money Services.
            All rights reserved.
          </p>

          <a
            href="https://www.yadgar.net"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold tracking-wider text-blue-400 transition hover:text-cyan-300 hover:drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]"
          >
            www.yadgar.net
          </a>

          <p className="text-[10px] tracking-[0.2em] text-slate-600">
            FINANCIAL MANAGEMENT PLATFORM
          </p>

        </div>

      </footer>

    </main>
  );
};

export default Home;
