'use strict';

/**
 * @type {import('next').NextConfig}
 **/
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['example.com'], // Add your domain here
  },
};

module.exports = nextConfig;