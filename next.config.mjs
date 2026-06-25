import path from "path";
import { fileURLToPath } from "url";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Há um package-lock.json solto em C:\Users\addva — fixamos a raiz neste projeto
  // para o tracing de arquivos do build/deploy não subir de pasta por engano.
  outputFileTracingRoot: dirname,
};

export default nextConfig;
