/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Temporary redirect: browsers do not cache it, so "/" stays free to change.
    return [{ source: "/", destination: "/home", permanent: false }];
  }
};

export default nextConfig;
