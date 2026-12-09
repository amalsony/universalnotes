import React from "react";
import "./LoginScreen.css";

// Config
import { config } from "../../config/config";

// Components
import LogoSVG from "../../assets/svgs/Logo";
import ContinueWithGoogle from "./auth/ContinueWithGoogle";

const FEATURES = [
  {
    title: "Read",
    body: "See notes on the pages you visit. No account needed.",
    icon: (
      <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Zm6.5 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
    ),
  },
  {
    title: "Write",
    body: "Add context when a page is missing something.",
    icon: <path d="M10.5 2.5l3 3L5 14H2v-3l8.5-8.5Z" />,
  },
  {
    title: "Rate",
    body: "Vote on notes so the helpful ones rise.",
    icon: (
      <path d="M5 7.5V14H2.5V7.5H5Zm0 0L8 2c1.2 0 2 .8 2 2v2h3a1.5 1.5 0 0 1 1.5 1.7l-.8 4.8A1.5 1.5 0 0 1 12.2 14H5" />
    ),
  },
];

export default function LoginScreen() {
  const handleLogin = () => {
    chrome.tabs.create({
      url: `${
        config.environment === "development"
          ? config.developmentAPIURL
          : config.productionAPIURL
      }/auth/google`,
      selected: true,
      active: true,
    });
  };

  return (
    <div className="login-screen-container">
      <a
        href="https://www.universalnotes.org"
        target="_blank"
        rel="noreferrer"
        className="login-screen-brand"
      >
        <LogoSVG width={20} height={20} color={"#0a96fb"} />
        <span className="login-screen-brand-title">UniversalNotes</span>
      </a>

      <h1 className="login-screen-title">
        Add context to any page on the web, and rate the notes others leave.
      </h1>

      <ul className="login-screen-features">
        {FEATURES.map((f) => (
          <li key={f.title} className="login-screen-feature">
            <span className="login-screen-feature-icon" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {f.icon}
              </svg>
            </span>
            <span>
              <span className="login-screen-feature-title">{f.title}</span>
              <span className="login-screen-feature-body">{f.body}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="login-screen-footer">
        <ContinueWithGoogle onClick={handleLogin} />
        <p className="login-screen-fineprint">
          Sign in to write and rate notes. It opens in a new tab.
        </p>
      </div>
    </div>
  );
}
