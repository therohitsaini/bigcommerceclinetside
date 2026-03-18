import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import { NavLink } from "react-router-dom";

const menuItems = [
  { path: "/admin", icon: "bi-grid-1x2-fill", label: "Dashboard" },
  {
    path: "/admin/consultant-list",
    icon: "bi-people-fill",
    label: "Consultant List",
  },
  { path: "/admin/history", icon: "bi-clock-history", label: "History" },
  {
    path: "/admin/wallet-management",
    icon: "bi-wallet2",
    label: "Wallet Management",
  },
  {
    path: "/admin/withdrawal-request",
    icon: "bi-cash-stack",
    label: "Withdrawal Request",
  },
  {
    path: "/admin/account-information",
    icon: "bi-person-badge-fill",
    label: "Account Information",
  },
  {
    path: "/admin/voucher-management",
    icon: "bi-ticket-perforated-fill",
    label: "Voucher Management",
  },
  {
    path: "/admin/admin-percentage",
    icon: "bi-percent",
    label: "Admin Charges",
  },
  {
    path: "/admin/revenue-management",
    icon: "bi-graph-up-arrow",
    label: "Revenue Management",
  },
  { path: "/admin/faq", icon: "bi-question-circle-fill", label: "FAQ" },
];

const LayoutBigCommerce = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleDesktopSidebarToggle = () => {
    const isMobile = window.innerWidth < 992;

    if (isMobile) {
      setIsMobileMenuOpen((prev) => !prev);
    } else {
      setIsSidebarCollapsed((prev) => !prev);
    }
  };

  return (
    <div
      className={`d-flex dashboard-frame-root${
        isSidebarCollapsed ? " dashboard-frame-root--collapsed" : ""
      }`}
    >
      {/* Mobile open button (shown when drawer is hidden) */}
      {!isMobileMenuOpen && (
        <button
          type="button"
          className="dashboard-mobile-toggle-btn d-lg-none"
          aria-label="Open sidebar"
          onClick={handleDesktopSidebarToggle}
        >
          <i className="bi bi-list" />
        </button>
      )}

      {/* Sidebar */}
      <aside
        className={`d-flex flex-column flex-shrink-0 dashboard-sidebar${
          isSidebarCollapsed ? " dashboard-sidebar--collapsed" : ""
        }${isMobileMenuOpen ? " dashboard-sidebar--mobile-open" : ""}`}
      >
        {/* Brand + toggle (dompet style) */}
        <div className="dashboard-sidebar-branding">
          <div className="d-flex align-items-center justify-content-between gap-2">
            <div className="d-flex align-items-center gap-2">
              <span className="dashboard-sidebar-logo">
                <i className="bi bi-wallet2" />
              </span>
              <div className="d-flex flex-column">
                <span className="dashboard-sidebar-logo-text">dompet</span>
              </div>
            </div>
            <button
              type="button"
              className="dashboard-sidebar-toggle"
              aria-label="Toggle sidebar"
              onClick={handleDesktopSidebarToggle}
            >
              <i
                className={`bi ${
                  isSidebarCollapsed
                    ? "bi-arrow-right-circle"
                    : "bi-arrow-left-circle"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Navigation items */}
        <ul
          className={`nav flex-column dashboard-sidebar-nav mt-3${
            isMobileMenuOpen ? " is-open" : ""
          }`}
        >
          {menuItems.map((item) => (
            <li className="nav-item" key={item.label}>
              <NavLink
                to={item.path}
                // end={item.path === "/admin" ? false : true}
                className={({ isActive }) =>
                  `nav-link${isActive ? " " : ""}`
                }
                title={isSidebarCollapsed ? item.label : undefined}
                aria-current={({ isActive }) => (isActive ? "page" : undefined)}
              >
                <span className="dashboard-sidebar-icon">
                  <i className={`bi ${item.icon}`} />
                </span>
                <span>{item.label}</span>
                <i className="bi bi-chevron-right ms-auto" />
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Footer text like screenshot */}
        <div className="dashboard-sidebar-footer mt-auto">
          <p className="dashboard-sidebar-footer-title mb-1">
            Dompet Payment Admin Dashboard
          </p>
          <p className="dashboard-sidebar-footer-text mb-1">
            © 2023 All Rights Reserved
          </p>
          <p className="dashboard-sidebar-footer-text mb-0">
            Made with <i className="bi bi-heart-fill mx-1" /> by DexignLab
          </p>
        </div>
      </aside>

      {/* Main content area (without topbar) */}
      <div className="flex-grow-1 d-flex flex-column dashboard-main-wrap">
        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default LayoutBigCommerce;
