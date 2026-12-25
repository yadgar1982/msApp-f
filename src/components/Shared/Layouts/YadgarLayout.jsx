import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import AppLoader from "../loader";
import { http } from "../../Modules/http";

// IMPORTANT: Change this path to the actual location of your branchSlice.js
import {
  fetchBranch,
  setSelectedBranch,
} from "../../../redux/slices/branchSlice";

const LOGIN_PATH = import.meta.env.VITE_LOGIN_PATH || "/login";

import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
  HomeOutlined,
  BellOutlined,
  UserOutlined,
  UploadOutlined,
  MoneyCollectOutlined,
  BranchesOutlined,
  DatabaseOutlined,
  CalendarOutlined,
} from "@ant-design/icons";

import { Button, Layout, Menu, Tooltip, Drawer, Select } from "antd";

const { Header, Content } = Layout;

const YadgarLayout = ({ children }) => {
  const [userInf, setUserInf] = useState(null);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [loading, setLoading] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // =========================================================
  // REDUX
  // =========================================================

  const dispatch = useDispatch();

  const {
    branches = [],
    selectedBranch,
    loading: branchLoading,
    error: branchError,
  } = useSelector((state) => state.branches);

  // =========================================================
  // FETCH ALL BRANCHES FROM API
  // =========================================================

  useEffect(() => {
    dispatch(fetchBranch());
  }, [dispatch]);

  // =========================================================
  // SELECT BRANCH
  // =========================================================

  const handleBranchChange = (branchId) => {
    const selected = branches.find((item) => item._id === branchId);

    if (selected) {
      dispatch(setSelectedBranch(selected));
    }
  };

  // =========================================================
  // BRANCH DROPDOWN
  // =========================================================

  const branchDropdown = (
    <Select
      showSearch
      allowClear={false}
      placeholder="Branch"
      optionFilterProp="label"
      value={selectedBranch?._id}
      onChange={handleBranchChange}
      loading={branchLoading}
      status={branchError ? "error" : undefined}
      size="small"
      popupMatchSelectWidth={220}
      style={{
        width: window.innerWidth < 640 ? 90 : 145,
        height: 25,
        fontSize: window.innerWidth < 640 ? 10 : 11,
      }}
      options={branches.map((item) => ({
        value: item._id,
        label: `${item.branch} (${item.branchCode})`,
      }))}
    />
  );

  // =========================================================
  // USER INFORMATION
  // =========================================================

  useEffect(() => {
    const stored = localStorage.getItem("userInfo");

    if (stored) {
      try {
        setUserInf(JSON.parse(stored));
      } catch (error) {
        console.error("Invalid userInfo:", error);
      }
    }
  }, []);

  // =========================================================
  // NAVIGATION
  // =========================================================

  const nav = ({ key }) => {
    navigate(key);
    setOpenDrawer(false);
  };

  // =========================================================
  // MENU ITEMS
  // =========================================================

  const menuItems = [
    {
      key: "/yadgar-dash",
      icon: <HomeOutlined />,
      label: "Yadgar Dashboard",
    },
    {
      key: "/yadgar/branch",
      icon: <BranchesOutlined />,
      label: "Branch",
    },
    {
      key: "/yadgar/register",
      icon: <UserOutlined />,
      label: "User Register",
    },
    {
      key: "/yadgar/branding",
      icon: <UploadOutlined />,
      label: "Branding",
    },
    {
      key: "/yadgar/currency",
      icon: <MoneyCollectOutlined />,
      label: "Currency",
    },

    {
      key: "/yadgar/attendance-report",
      icon: <CalendarOutlined />,
      label: "Attendance Report",
    },

    {
      key: "/yadgar/backup",
      icon: <DatabaseOutlined />,
      label: "Backup & Restore",
    },
  ];
  // =========================================================
  // LOGOUT
  // =========================================================

  const logoutFunc = async () => {
    try {
      setLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 1200));

      await http().post("/api/auth/logout");

      localStorage.removeItem("userInfo");
      localStorage.removeItem("branding");

      navigate(LOGIN_PATH, { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // USER INITIAL
  // =========================================================

  const userInitial = userInf?.fullname
    ? userInf.fullname.charAt(0).toUpperCase()
    : "U";

  return (
    <Layout className="!min-h-screen !bg-[#f8fafc] ">
      {/* LOADING */}
      {loading && <AppLoader title="Signing Out..." />}

      <Layout>
        {/* =====================================================
            NAVBAR
        ===================================================== */}

        <Header
          className="
            !h-[68px]
            !px-3
            md:!px-5
            !bg-gradient-to-r
            !from-[#101c32]
            !via-[#172943]
            !to-[#101c32]
            !shadow-[0_7px_22px_rgba(15,23,42,0.18)]
            !relative
            !z-[5]
            !flex
            !items-center
            !justify-between
            !border-0
            !shadow-lg
          "
        >
          {/* LEFT SIDE */}

          <div className="flex items-center gap-1 min-w-0 flex-1">
            {/* MENU BUTTON */}

            <Button
              type="text"
              onClick={() => setOpenDrawer(true)}
              className="
                !w-10
                !h-10
                !flex
                !items-center
                !justify-center
                !rounded-xl
                hover:!bg-white/10
              "
              icon={<MenuUnfoldOutlined className="!text-white !text-xl" />}
            />

            {/* LOGO + BRAND */}

            <div className="flex items-center gap-3 mr-2">
              <div
                className="
                  !w-10
                  !h-10
                  !rounded-xl
                  !bg-gradient-to-br
                  !from-blue-500
                  !to-cyan-400
                  !flex
                  !items-center
                  !justify-center
                  !shadow-md
                  !flex-shrink-0
                "
              >
                <span className="!text-white !font-bold !text-sm">MS</span>
              </div>

              <div className="hidden lg:flex flex-col justify-center">
                <div className="!text-white !font-semibold !text-sm !leading-4">
                  Money Services
                </div>

                <div className="!text-slate-400 !text-[10px] !leading-4">
                  Management System
                </div>
              </div>
            </div>

            {/* DESKTOP NAVIGATION */}

            <Menu
              mode="horizontal"
              theme="dark"
              items={menuItems}
              overflowedIndicator={null}
              selectedKeys={[location.pathname]}
              onClick={nav}
              className="
                modern-navbar-menu
                !bg-transparent
                !border-0
                hidden
                md:flex
                !items-center
                !gap-1
                !px-2
                [&_.ant-menu-item]:!inline-flex
                [&_.ant-menu-item]:!items-center
                [&_.ant-menu-item]:!justify-center
                [&_.ant-menu-item]:!h-11
                [&_.ant-menu-item]:!leading-none
                [&_.ant-menu-item]:!mx-[3px]
                [&_.ant-menu-item]:!px-[15px]
                [&_.ant-menu-item]:!rounded-[13px]
                [&_.ant-menu-item]:!border
                [&_.ant-menu-item]:!border-white/10
                [&_.ant-menu-item]:!text-slate-300
                [&_.ant-menu-item]:!text-[13px]
                [&_.ant-menu-item]:!font-semibold
                [&_.ant-menu-item]:!bg-gradient-to-br
                [&_.ant-menu-item]:!from-white/10
                [&_.ant-menu-item]:!to-white/[0.03]
                [&_.ant-menu-item]:!shadow-[0_4px_0_rgba(4,12,27,0.38),0_7px_13px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.12)]
                [&_.ant-menu-item]:!transition-all
                [&_.ant-menu-item]:!duration-200
                [&_.ant-menu-item:hover]:!text-white
                [&_.ant-menu-item:hover]:!-translate-y-[3px]
                [&_.ant-menu-item:hover]:!border-sky-300/30
                [&_.ant-menu-item:hover]:!bg-[#263f61]
                [&_.ant-menu-item-selected]:!text-white
                [&_.ant-menu-item-selected]:!-translate-y-0.5
                [&_.ant-menu-item-selected]:!border-sky-300/70
                [&_.ant-menu-item-selected]:!bg-gradient-to-br
                [&_.ant-menu-item-selected]:!from-[#2878ed]
                [&_.ant-menu-item-selected]:!via-[#168fe5]
                [&_.ant-menu-item-selected]:!to-[#08a9c5]
                [&_.ant-menu-item::after]:!hidden
                [&_.ant-menu-item_.anticon]:!text-base
                [&_.ant-menu-item_.anticon]:!mr-2
              "
              style={{
                flex: 1,
                minWidth: 0,
                whiteSpace: "nowrap",
              }}
            />
          </div>

          {/* RIGHT SIDE */}

          {/* RIGHT SIDE */}

          {/* RIGHT SIDE */}
          <div className="!flex !items-center !gap-1 sm:!gap-3 !shrink-0">
            {/* USER + BRANCH */}
            <div className="!flex !items-center !gap-1 sm:!gap-3 !h-10 sm:!h-12 !px-1.5 sm:!px-3 !rounded-xl !bg-white/5 !border !border-white/10">
              {/* AVATAR */}
              <div className="!w-8 sm:!w-9 !h-8 sm:!h-9 !rounded-full !bg-gradient-to-br !from-blue-400 !to-cyan-400 !flex !items-center !justify-center !shrink-0">
                <span className="!text-white !font-semibold !text-sm">
                  {userInitial}
                </span>
              </div>

              {/* USER DETAILS - HIDDEN ON MOBILE */}
              <div className="!hidden sm:!flex !flex-col !justify-center !min-w-[90px]">
                <span className="!text-white !text-[11px] !font-semibold !leading-4">
                  {userInf?.fullname || "System User"}
                </span>
                <span className="!text-slate-300 !text-[9px] !leading-3">
                  My Branch:{" "}
                  {selectedBranch?.branch || userInf?.branch || "Main"}
                </span>
              </div>

              {/* BRANCH SELECTOR */}
              <div className="!w-[90px] sm:!w-auto">{branchDropdown}</div>
            </div>

            {/* LOGOUT */}
            <Tooltip title="Logout">
              <Button
                type="text"
                onClick={logoutFunc}
                className="!w-9 !h-9 !flex !items-center !justify-center !rounded-lg hover:!bg-red-500/10"
              >
                <LogoutOutlined className="!text-slate-300 hover:!text-red-400 !text-lg" />
              </Button>
            </Tooltip>
          </div>
        </Header>

        {/* =====================================================
            MOBILE DRAWER
        ===================================================== */}

        <Drawer
          placement="left"
          open={openDrawer}
          onClose={() => setOpenDrawer(false)}
          width={275}
          closable={false}
          styles={{
            body: {
              padding: 0,
              background: "#f8fafc",
            },
          }}
        >
          <div className="!flex !flex-col !h-full !bg-[#f8fafc]">
            {/* DRAWER HEADER */}

            <div
              className="
                !h-[68px]
                !px-5
                !bg-[#0f172a]
                !flex
                !items-center
                !justify-between
              "
            >
              <div className="!flex !items-center !gap-3">
                <div
                  className="
                    !w-10
                    !h-10
                    !rounded-xl
                    !bg-gradient-to-br
                    !from-blue-500
                    !to-cyan-400
                    !flex
                    !items-center
                    !justify-center
                  "
                >
                  <span className="!text-white !font-bold !text-sm">MS</span>
                </div>

                <div>
                  <div className="!text-white !font-semibold !text-sm">
                    Money Services
                  </div>

                  <div className="!text-slate-400 !text-[10px]">
                    Management System
                  </div>
                </div>
              </div>

              <Button
                type="text"
                onClick={() => setOpenDrawer(false)}
                icon={<MenuFoldOutlined />}
                className="
                  !text-slate-300
                  hover:!text-white
                  hover:!bg-white/10
                  !rounded-lg
                "
              />
            </div>

            {/* DRAWER NAVIGATION */}

            <div className="!p-3">
              <div
                className="
                  !px-3
                  !pt-2
                  !pb-3
                  !text-[10px]
                  !font-semibold
                  !uppercase
                  !tracking-widest
                  !text-slate-400
                "
              >
                Navigation
              </div>

              <Menu
                mode="inline"
                theme="light"
                items={menuItems}
                selectedKeys={[location.pathname]}
                onClick={nav}
                className="
                  modern-drawer-menu
                  !border-0
                  !bg-transparent
                  !w-full
                  [&_.ant-menu-item]:!flex
                  [&_.ant-menu-item]:!items-center
                  [&_.ant-menu-item]:!h-[49px]
                  [&_.ant-menu-item]:!leading-none
                  [&_.ant-menu-item]:!my-2
                  [&_.ant-menu-item]:!mx-0
                  [&_.ant-menu-item]:!px-4
                  [&_.ant-menu-item]:!rounded-[13px]
                  [&_.ant-menu-item]:!border
                  [&_.ant-menu-item]:!border-slate-200
                  [&_.ant-menu-item]:!text-slate-600
                  [&_.ant-menu-item]:!text-[13px]
                  [&_.ant-menu-item]:!font-semibold
                  [&_.ant-menu-item]:!bg-gradient-to-br
                  [&_.ant-menu-item]:!from-white
                  [&_.ant-menu-item]:!to-slate-100
                  [&_.ant-menu-item]:!shadow-[0_4px_0_#e2e8f0,0_6px_12px_rgba(15,23,42,0.055),inset_0_1px_0_#fff]
                  [&_.ant-menu-item]:!transition-all
                  [&_.ant-menu-item]:!duration-200
                  [&_.ant-menu-item:hover]:!text-blue-700
                  [&_.ant-menu-item:hover]:!translate-x-[3px]
                  [&_.ant-menu-item-selected]:!text-white
                  [&_.ant-menu-item-selected]:!border-blue-400
                  [&_.ant-menu-item-selected]:!bg-gradient-to-br
                  [&_.ant-menu-item-selected]:!from-[#2878ed]
                  [&_.ant-menu-item-selected]:!to-[#089fca]
                  [&_.ant-menu-item-selected]:!shadow-[0_4px_0_#1e55a8,0_8px_15px_rgba(37,99,235,0.19),inset_0_1px_0_rgba(255,255,255,0.32)]
                  [&_.ant-menu-item::after]:!hidden
                  [&_.ant-menu-item_.anticon]:!text-[17px]
                  [&_.ant-menu-item_.anticon]:!mr-3
                "
              />
            </div>

            {/* DRAWER USER */}

            <div className="!mt-auto !p-4">
              <div
                className="
                  !p-3
                  !rounded-xl
                  !bg-white
                  !border
                  !border-slate-200
                  !shadow-sm
                  !flex
                  !items-center
                  !gap-3
                "
              >
                <div
                  className="
                    !w-10
                    !h-10
                    !rounded-full
                    !bg-gradient-to-br
                    !from-blue-500
                    !to-cyan-400
                    !flex
                    !items-center
                    !justify-center
                    !flex-shrink-0
                  "
                >
                  <span className="!text-white !font-semibold">
                    {userInitial}
                  </span>
                </div>

                <div className="!min-w-0 !flex-1">
                  <div className="!text-sm !font-semibold !text-slate-800 !truncate">
                    {userInf?.fullname || "System User"}
                  </div>

                  <div className="!mt-2">{branchDropdown}</div>
                </div>
              </div>
            </div>
          </div>
        </Drawer>

        {/* =====================================================
            CONTENT
        ===================================================== */}

        <Content
          style={{
            margin: 0,
            padding: 5,
            minHeight: 280,
            background: "#f8fafc",
          }}
          className="!h-screen !overflow-auto"
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default YadgarLayout;
