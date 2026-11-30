"use client";

import { useState } from "react";
import Image from "next/image";
import {
  User,
  Lock,
  Eye,
  EyeOff,
  Users,
  GraduationCap,
  Layers,
  HelpCircle,
  KeyRound,
  Building2,
} from "lucide-react";
import "./LoginPage.css";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="sbjit-login-page">
      <div className="sbjit-login-card">
        <div className="sbjit-login-row">
          {/* Brand column */}
          <div className="sbjit-brand-col">
            <div className="sbjit-brand-media">
              <Image
                src="/sites/sbjit/brand.png"
                alt="EduPlus Campus"
                width={900}
                height={700}
                className="sbjit-brand-img"
                priority
              />
              <div className="sbjit-stats-overlay">
                <div className="sbjit-stats-row">
                  <div className="sbjit-stat">
                    <span className="sbjit-stat-icon">
                      <Users size={22} color="white" />
                    </span>
                    <div>
                      <div className="sbjit-stat-num">175+</div>
                      <div className="sbjit-stat-label">Happy Clients</div>
                    </div>
                  </div>
                  <span className="sbjit-stat-divider" />
                  <div className="sbjit-stat">
                    <span className="sbjit-stat-icon">
                      <GraduationCap size={22} color="white" />
                    </span>
                    <div>
                      <div className="sbjit-stat-num">5L+</div>
                      <div className="sbjit-stat-label">Learners</div>
                    </div>
                  </div>
                  <span className="sbjit-stat-divider" />
                  <div className="sbjit-stat">
                    <span className="sbjit-stat-icon">
                      <Layers size={22} color="white" />
                    </span>
                    <div>
                      <div className="sbjit-stat-num">50+</div>
                      <div className="sbjit-stat-label">Modules</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="sbjit-form-col">
            <div className="sbjit-form-wrap">
              <div className="sbjit-logo-wrap">
                <Image
                  src="/sites/sbjit/logo.jpeg"
                  alt="SBJIT Logo"
                  width={90}
                  height={90}
                  className="sbjit-logo"
                />
              </div>

              <div className="sbjit-signin-title">
                <span style={{ color: "#292dc2" }}>Student Sign</span>
                <span style={{ color: "#f39c12" }}>-In</span>
              </div>

              <form noValidate onSubmit={(e) => e.preventDefault()}>
                {/* Username */}
                <div className="sbjit-field">
                  <span className="sbjit-field-prepend">
                    <User size={18} className="sbjit-field-icon" />
                  </span>
                  <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="sbjit-input"
                    autoComplete="username"
                  />
                </div>

                {/* Password */}
                <div className="sbjit-field">
                  <span className="sbjit-field-prepend">
                    <Lock size={18} className="sbjit-field-icon" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="sbjit-input"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="sbjit-field-append"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <Eye size={18} className="sbjit-field-icon" />
                    ) : (
                      <EyeOff size={18} className="sbjit-field-icon" />
                    )}
                  </button>
                </div>

                <button type="submit" className="sbjit-sign-in-btn">
                  SIGN IN
                </button>
              </form>

              <div className="sbjit-link-row">
                <button type="button" className="sbjit-link-btn">
                  <HelpCircle size={18} />
                  <span>Help</span>
                </button>
                <button type="button" className="sbjit-link-btn">
                  <KeyRound size={18} />
                  <span>Forgot Password?</span>
                </button>
              </div>

              <div className="sbjit-bottom-row">
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Image
                    src="/sites/sbjit/android.jpeg"
                    alt="Get it on Google Play"
                    width={120}
                    height={35}
                    className="sbjit-app-badge"
                  />
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Image
                    src="/sites/sbjit/iphone.jpeg"
                    alt="Download on the App Store"
                    width={120}
                    height={35}
                    className="sbjit-app-badge"
                  />
                </a>
                <button type="button" className="sbjit-org-btn">
                  <Building2 size={16} />
                  <span>Org Code</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
