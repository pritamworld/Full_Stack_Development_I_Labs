/** @type {import('next').NextConfig} */
const nextConfig = {
  // Stop `next dev` from generating AGENTS.md.
  agentRules: false,
  // Pin the project root so lockfiles in parent folders are ignored.
  turbopack: {
    root: import.meta.dirname,
  },
}

export default nextConfig
