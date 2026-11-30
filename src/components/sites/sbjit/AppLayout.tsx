"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BarChart2,
  HelpCircle,
  Bell,
  Maximize2,
  Menu,
  X,
  Play,
  MessageCircle,
  Briefcase,
  AtSign,
  ChevronRight,
} from "lucide-react";
import "./AppLayout.css";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface AppLayoutProps {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

const sidebarLinks = [
  { href: "/dashboard", icon: <Home size={18} />, label: "Home" },
  { href: "/dashboard", icon: <BarChart2 size={18} />, label: "Dashboard" },
  { href: "#", icon: <HelpCircle size={18} />, label: "Query" },
  { href: "#", icon: <HelpCircle size={18} />, label: "Help" },
  { href: "#", icon: <Bell size={18} />, label: "Notification" },
  { href: "#", icon: <Maximize2 size={18} />, label: "Full Screen" },
];

const moduleLinks = [
  { href: "/accounts", label: "Accounts" },
  { href: "/admission", label: "Admission" },
  { href: "/exam-form", label: "Examination" },
  { href: "/feedback", label: "Feedback" },
  { href: "/attendance", label: "My Attendance" },
  { href: "/timetable", label: "My Time Table" },
  { href: "/student-joining", label: "Registration" },
];

export default function AppLayout({ children, breadcrumbs }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="sbjit-app">
      {/* Sidebar overlay */}
      {sidebarOpen && (
        <div
          className="sbjit-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <nav
        className={`sbjit-sidebar ${sidebarOpen ? "sbjit-sidebar--open" : ""}`}
      >
        <button
          className="sbjit-sidebar-close"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        >
          <X size={20} />
        </button>
        <div className="sbjit-sidebar-content">
          {sidebarLinks.map((link, i) => (
            <Link
              key={i}
              href={link.href}
              className="sbjit-sidebar-item"
              onClick={() => setSidebarOpen(false)}
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
          <div className="sbjit-sidebar-divider" />
          {moduleLinks.map((link, i) => (
            <Link
              key={i}
              href={link.href}
              className={`sbjit-sidebar-item ${pathname === link.href ? "sbjit-sidebar-item--active" : ""}`}
              onClick={() => setSidebarOpen(false)}
            >
              <ChevronRight size={16} />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Top AppBar (app-bar1) */}
      <header className="sbjit-appbar">
        <div className="sbjit-appbar-logo">
          <Image
            src="/sites/sbjit/logo.jpeg"
            alt="SBJIT Logo"
            width={50}
            height={50}
            className="sbjit-appbar-logo-img"
          />
        </div>
        <button
          className="sbjit-hamburger"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
        <div className="sbjit-appbar-title">
          S. B. Jain Institute of Technology, Management &amp; Research, Nagpur
        </div>
        <div className="sbjit-appbar-actions">
          <span className="sbjit-speed">
            <span className="sbjit-speed-label">4G</span>⚡️ 1.5 Mbps
          </span>
          <Link href="/dashboard" className="sbjit-nav-btn" title="Home">
            <Home size={22} />
          </Link>
          <Link href="#" className="sbjit-nav-btn" title="Analytics">
            <BarChart2 size={22} />
          </Link>
          <Link href="#" className="sbjit-nav-btn" title="Query">
            <HelpCircle size={22} />
          </Link>
          <div className="sbjit-notification-wrap">
            <Link href="#" className="sbjit-nav-btn" title="Notifications">
              <Bell size={22} />
            </Link>
            <span className="sbjit-badge">0</span>
          </div>
          <div className="sbjit-avatar" title="ATHARVA JADHAV">
            AJ
          </div>
        </div>
      </header>

      {/* User Info Bar (app-two) */}
      <div className="sbjit-userbar">
        <div className="sbjit-userbar-inner">
          <div className="sbjit-user-info">
            <div className="sbjit-user-avatar-wrap">
              <div className="sbjit-user-avatar">AJ</div>
            </div>
            <span className="sbjit-username">ATHARVA JADHAV</span>
            <span className="sbjit-status-chip">
              <span className="sbjit-status-dot" />
              Active
            </span>
          </div>
          <div className="sbjit-user-meta">
            <span className="sbjit-meta-item">Registration No: CS25134</span>
            <span className="sbjit-meta-sep">|</span>
            <span className="sbjit-meta-item">
              B. Tech. in Computer Science and Engineering
            </span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="sbjit-main">
        {/* Breadcrumb */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="sbjit-breadcrumb" aria-label="breadcrumb">
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="sbjit-breadcrumb-item">
                {i > 0 && <span className="sbjit-breadcrumb-sep">/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="sbjit-breadcrumb-link">
                    {i === 0 ? <Home size={14} className="inline" /> : null}{" "}
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="sbjit-breadcrumb-current">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="sbjit-content">{children}</div>
      </main>

      {/* Footer */}
      <footer className="sbjit-footer">
        <span>Powered By</span>
        <Image
          src="/sites/sbjit/icons/1.png"
          alt="EduPlus Campus"
          width={70}
          height={22}
          className="sbjit-footer-logo"
        />
        <a
          href="https://www.youtube.com/channel/UCisFmSqTOFXMcpb7GlmE_7A"
          target="_blank"
          rel="noopener noreferrer"
          className="sbjit-footer-icon"
          style={{ color: "red" }}
        >
          <Play size={20} />
        </a>
        <a
          href="https://www.facebook.com/edutech4"
          target="_blank"
          rel="noopener noreferrer"
          className="sbjit-footer-icon sbjit-footer-icon--fb"
        >
          <MessageCircle size={20} />
        </a>
        <a href="#" className="sbjit-footer-icon sbjit-footer-icon--tw">
          <AtSign size={20} />
        </a>
        <a href="#" className="sbjit-footer-icon sbjit-footer-icon--li">
          <Briefcase size={20} />
        </a>
      </footer>
    </div>
  );
}
