const securityHeaders = [
  {key:"X-Content-Type-Options",value:"nosniff"},
  {key:"Referrer-Policy",value:"no-referrer"},
  {key:"X-Frame-Options",value:"DENY"},
  {key:"Permissions-Policy",value:"geolocation=(self), camera=(self), microphone=()"},
  {key:"X-Robots-Tag",value:"noindex, nofollow"}
];
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{source:"/(.*)",headers:securityHeaders}];
  }
};
export default nextConfig;
