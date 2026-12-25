
import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  ApartmentOutlined,
  ArrowRightOutlined,
  LockOutlined,
  UserOutlined,
  UploadOutlined,
  MoneyCollectOutlined,
  DatabaseOutlined,
  CalendarOutlined,
  AppstoreOutlined,
  BranchesOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";

const managementAreas = [
  {
    title: "Branch Configuration",
    description: "Create, view, and manage application branches.",
    path: "/yadgar/branch",
    icon: ApartmentOutlined,
    color: "from-cyan-500 to-blue-600",
    tag: "Branch Management",
  },
  {
    title: "User Register",
    description: "Manage users and their application access.",
    path: "/yadgar/register",
    icon: UserOutlined,
    color: "from-violet-500 to-purple-600",
    tag: "User Management",
  },
  {
    title: "Branding",
    description: "Configure company information, logos, and branding.",
    path: "/yadgar/branding",
    icon: UploadOutlined,
    color: "from-pink-500 to-rose-600",
    tag: "Customization",
  },
  {
    title: "Currency",
    description: "Manage currencies and branch currency settings.",
    path: "/yadgar/currency",
    icon: MoneyCollectOutlined,
    color: "from-emerald-500 to-teal-600",
    tag: "Financial Settings",
  },
  {
    title: "Attendance Report",
    description: "Access employee attendance reports.",
    path: "/yadgar/attendance-report",
    icon: CalendarOutlined,
    color: "from-orange-500 to-amber-600",
    tag: "Reports",
  },
  {
    title: "Backup & Restore",
    description: "Create backups and restore database records.",
    path: "/yadgar/backup",
    icon: DatabaseOutlined,
    color: "from-blue-500 to-indigo-600",
    tag: "Data Protection",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();

  const {
    branches = [],
    selectedBranch,
  } = useSelector((state) => state.branches || {});

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo") || "{}"
  );

  return (
    <main className="min-h-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HERO */}
        <section className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-6 py-8 text-white shadow-xl sm:px-9 sm:py-10">

          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-5 -top-12 h-52 w-52 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div className="max-w-2xl">

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                MANAGEMENT WORKSPACE
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Yadgar Manager Dashboard
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Welcome, {userInfo?.fullname || "Manager"}. Manage your
                branches, users, financial settings, reports, and
                database operations from one central workspace.
              </p>

            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur-sm">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-400/15 text-blue-200">
                <AppstoreOutlined className="text-2xl" />
              </div>

              <div>
                <p className="text-sm font-semibold text-white">
                  Manager Workspace
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Central management portal
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* OVERVIEW STATISTICS */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Branches
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {branches.length}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <BranchesOutlined className="text-xl" />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Branches available in the system
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Selected Branch
                </p>
                <h2 className="mt-2 truncate text-xl font-bold text-slate-900">
                  {selectedBranch?.branch || "Not Selected"}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ApartmentOutlined className="text-xl" />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Current management branch
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Management Modules
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {managementAreas.length}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <AppstoreOutlined className="text-xl" />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Available management tools
            </p>
          </div>

        </section>

        {/* MODULE HEADING */}
        <section className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Management Tools
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              Application Management
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Select a module to access its management features.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
            <LockOutlined />
            Authorized Manager Access
          </div>

        </section>

        {/* MANAGEMENT CARDS */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {managementAreas.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className="group flex min-h-[225px] flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-100"
              >

                <div className="flex items-start justify-between">

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg`}
                  >
                    <Icon className="text-xl" />
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {item.tag}
                  </span>

                </div>

                <h3 className="mt-5 text-base font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700">

                  <span>Open Module</span>

                  <ArrowRightOutlined className="transition-transform group-hover:translate-x-1" />

                </div>

              </button>
            );
          })}

        </section>

        {/* SECURITY INFORMATION */}
        <section className="mt-7 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:flex sm:items-center sm:gap-4">

          <div className="mb-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm sm:mb-0">
            <SafetyCertificateOutlined className="text-xl" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Management & Branch Security
            </h3>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Management operations follow your assigned permissions
              and selected branch. Continue using the branch selector
              in the navigation bar to manage the appropriate branch.
            </p>
          </div>

        </section>

      </div>
    </main>
  );
};

export default Dashboard;
