/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {source:'/:path*',headers:[
        {key:'Strict-Transport-Security',value:'max-age=31536000; includeSubDomains'},
        {key:'X-Content-Type-Options',value:'nosniff'},
        {key:'X-Frame-Options',value:'SAMEORIGIN'},
        {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
        {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},
      ]},
      {source:'/admin/:path*',headers:[{key:'Cache-Control',value:'private, no-store, max-age=0'}]},
    ];
  },
};

export default nextConfig;
