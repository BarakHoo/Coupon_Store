// Central API base URL for all backend calls.
// In local dev this defaults to the backend on localhost:8080.
// In production behind the reverse proxy it is set at build time via
// REACT_APP_API_BASE (e.g. "/coupon/api") so the app works under a subpath.
const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8080";

export default API_BASE;
