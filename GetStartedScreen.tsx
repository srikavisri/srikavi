import React from "react";

type Props = {
  appName?: string;
  logoUrl?: string;
  onGetStarted?: () => void;
  onSignIn?: () => void;
  subtitle?: string;
};

/**
 * Simple, accessible "Get Started" screen component.
 * - Keep styling in your app (classNames provided).
 * - Designed to be the first screen after install / first-run.
 */
export const GetStartedScreen: React.FC<Props> = ({
  appName = "Billing App",
  logoUrl,
  onGetStarted,
  onSignIn,
  subtitle = "Create invoices, track payments, and manage customers easily.",
}) => {
  return (
    <div className="gs-container" style={containerStyle}>
      <header style={headerStyle}>
        <div style={brandStyle}>
          {logoUrl ? (
            <img src={logoUrl} alt={`${appName} logo`} style={logoStyle} />
          ) : (
            <div style={logoPlaceholderStyle}>{appName.charAt(0)}</div>
          )}
          <div style={{ marginLeft: 12 }}>
            <h1 style={appNameStyle}>{appName}</h1>
            <div style={taglineStyle}>Your billing, simplified</div>
          </div>
        </div>
      </header>

      <main style={mainStyle}>
        <div style={cardStyle}>
          <h2 style={titleStyle}>Welcome to {appName}</h2>
          <p style={subtitleStyle}>{subtitle}</p>

          <ul style={featuresListStyle}>
            <li>Set up your company profile and branding</li>
            <li>Add customers and products/services</li>
            <li>Create invoices, receive payments, and reconcile</li>
            <li>Run reports and export data</li>
          </ul>

          <div style={actionsStyle}>
            <button
              onClick={onGetStarted}
              style={primaryButtonStyle}
              aria-label="Get started"
            >
              Get started
            </button>

            <button
              onClick={onSignIn}
              style={linkButtonStyle}
              aria-label="Sign in"
            >
              Sign in
            </button>
          </div>

          <div style={footNoteStyle}>
            <small>
              By continuing you accept the <a href="#">Terms</a> and {" "}
              <a href="#">Privacy Policy</a>.
            </small>
          </div>
        </div>
      </main>

      <footer style={footerStyle}>
        <small>Need help? <a href="#">Contact support</a></small>
      </footer>
    </div>
  );
};

/* Inline styles for quick preview; replace with your app CSS or Tailwind classes */
const containerStyle: React.CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  background:
    "linear-gradient(180deg, rgba(250,250,252,1) 0%, rgba(242,247,255,1) 100%)",
  fontFamily: "Inter, Roboto, system-ui, -apple-system, sans-serif",
  color: "#0f172a",
  padding: "24px",
  boxSizing: "border-box",
};

const headerStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: 1000,
  marginBottom: 24,
};

const brandStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
};

const logoStyle: React.CSSProperties = {
  width: 56,
  height: 56,
  objectFit: "contain",
  borderRadius: 8,
  background: "#fff",
  padding: 6,
  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
};

const logoPlaceholderStyle: React.CSSProperties = {
  width: 56,
  height: 56,
  borderRadius: 8,
  background: "#e6eef8",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 700,
  color: "#1e3a8a",
};

const appNameStyle: React.CSSProperties = {
  margin: 0,
  fontSize: 18,
  fontWeight: 700,
};

const taglineStyle: React.CSSProperties = {
  fontSize: 12,
  color: "#475569",
  marginTop: 2,
};

const mainStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: 900,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flex: 1,
};

const cardStyle: React.CSSProperties = {
  width: "100%",
  background: "#ffffff",
  borderRadius: 12,
  padding: 32,
  boxShadow: "0 6px 20px rgba(2,6,23,0.08)",
  textAlign: "center",
};

const titleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: 28,
  fontWeight: 700,
};

const subtitleStyle: React.CSSProperties = {
  color: "#475569",
  marginTop: 8,
  marginBottom: 20,
};

const featuresListStyle: React.CSSProperties = {
  textAlign: "left",
  maxWidth: 520,
  margin: "0 auto 20px",
  lineHeight: 1.6,
  color: "#334155",
};

const actionsStyle: React.CSSProperties = {
  display: "flex",
  gap: 12,
  justifyContent: "center",
  marginTop: 12,
};

const primaryButtonStyle: React.CSSProperties = {
  background: "#0f62fe",
  color: "#fff",
  border: "none",
  padding: "12px 20px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 15,
};

const linkButtonStyle: React.CSSProperties = {
  background: "transparent",
  color: "#0f62fe",
  border: "none",
  padding: "12px 20px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 15,
};

const footNoteStyle: React.CSSProperties = {
  marginTop: 16,
  color: "#94a3b8",
};

const footerStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: 900,
  marginTop: 24,
  textAlign: "center",
  color: "#94a3b8",
};
export default GetStartedScreen;