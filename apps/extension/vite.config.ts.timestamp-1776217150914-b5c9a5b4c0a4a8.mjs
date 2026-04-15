// vite.config.ts
import { defineConfig } from "file:///C:/Projects/fares/ManhwaDownloaderExtention/node_modules/.pnpm/vite@4.5.14_@types+node@25.6.0/node_modules/vite/dist/node/index.js";
import react from "file:///C:/Projects/fares/ManhwaDownloaderExtention/node_modules/.pnpm/@vitejs+plugin-react@4.7.0_vite@4.5.14_@types+node@25.6.0_/node_modules/@vitejs/plugin-react/dist/index.js";
import { crx } from "file:///C:/Projects/fares/ManhwaDownloaderExtention/node_modules/.pnpm/@crxjs+vite-plugin@2.4.0_vite@4.5.14_@types+node@25.6.0_/node_modules/@crxjs/vite-plugin/dist/index.mjs";

// manifest.json
var manifest_default = {
  manifest_version: 3,
  name: "Manhwa Lens: Instant Translator",
  version: "0.0.1",
  description: "Translate manhwa and webtoon images in real-time while you read.",
  action: {
    default_popup: "index.html"
  },
  permissions: ["storage", "activeTab", "scripting"],
  host_permissions: ["https://www.webtoons.com/*"],
  content_scripts: [
    {
      js: ["src/content/index.ts"],
      matches: ["https://www.webtoons.com/*"]
    }
  ]
};

// vite.config.ts
var vite_config_default = defineConfig({
  plugins: [react(), crx({ manifest: manifest_default })],
  server: {
    port: 5173,
    strictPort: true,
    hmr: {
      port: 5173
    },
    // Required for CRXJS to handle HMR correctly in Manifest V3
    cors: true,
    origin: "http://localhost:5173"
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiLCAibWFuaWZlc3QuanNvbiJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFByb2plY3RzXFxcXGZhcmVzXFxcXE1hbmh3YURvd25sb2FkZXJFeHRlbnRpb25cXFxcYXBwc1xcXFxleHRlbnNpb25cIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFByb2plY3RzXFxcXGZhcmVzXFxcXE1hbmh3YURvd25sb2FkZXJFeHRlbnRpb25cXFxcYXBwc1xcXFxleHRlbnNpb25cXFxcdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L1Byb2plY3RzL2ZhcmVzL01hbmh3YURvd25sb2FkZXJFeHRlbnRpb24vYXBwcy9leHRlbnNpb24vdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcclxuaW1wb3J0IHJlYWN0IGZyb20gJ0B2aXRlanMvcGx1Z2luLXJlYWN0JztcclxuaW1wb3J0IHsgY3J4IH0gZnJvbSAnQGNyeGpzL3ZpdGUtcGx1Z2luJztcclxuaW1wb3J0IG1hbmlmZXN0IGZyb20gJy4vbWFuaWZlc3QuanNvbic7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xyXG4gIHBsdWdpbnM6IFtyZWFjdCgpLCBjcngoeyBtYW5pZmVzdCB9KV0sXHJcbiAgc2VydmVyOiB7XHJcbiAgICBwb3J0OiA1MTczLFxyXG4gICAgc3RyaWN0UG9ydDogdHJ1ZSxcclxuICAgIGhtcjoge1xyXG4gICAgICBwb3J0OiA1MTczLFxyXG4gICAgfSxcclxuICAgIC8vIFJlcXVpcmVkIGZvciBDUlhKUyB0byBoYW5kbGUgSE1SIGNvcnJlY3RseSBpbiBNYW5pZmVzdCBWM1xyXG4gICAgY29yczogdHJ1ZSxcclxuICAgIG9yaWdpbjogJ2h0dHA6Ly9sb2NhbGhvc3Q6NTE3MycsXHJcbiAgfSxcclxufSk7XHJcbiIsICJ7XHJcbiAgXCJtYW5pZmVzdF92ZXJzaW9uXCI6IDMsXHJcbiAgXCJuYW1lXCI6IFwiTWFuaHdhIExlbnM6IEluc3RhbnQgVHJhbnNsYXRvclwiLFxyXG4gIFwidmVyc2lvblwiOiBcIjAuMC4xXCIsXHJcbiAgXCJkZXNjcmlwdGlvblwiOiBcIlRyYW5zbGF0ZSBtYW5od2EgYW5kIHdlYnRvb24gaW1hZ2VzIGluIHJlYWwtdGltZSB3aGlsZSB5b3UgcmVhZC5cIixcclxuICBcImFjdGlvblwiOiB7XHJcbiAgICBcImRlZmF1bHRfcG9wdXBcIjogXCJpbmRleC5odG1sXCJcclxuICB9LFxyXG4gIFwicGVybWlzc2lvbnNcIjogW1wic3RvcmFnZVwiLCBcImFjdGl2ZVRhYlwiLCBcInNjcmlwdGluZ1wiXSxcclxuICBcImhvc3RfcGVybWlzc2lvbnNcIjogW1wiaHR0cHM6Ly93d3cud2VidG9vbnMuY29tLypcIl0sXHJcbiAgXCJjb250ZW50X3NjcmlwdHNcIjogW1xyXG4gICAge1xyXG4gICAgICBcImpzXCI6IFtcInNyYy9jb250ZW50L2luZGV4LnRzXCJdLFxyXG4gICAgICBcIm1hdGNoZXNcIjogW1wiaHR0cHM6Ly93d3cud2VidG9vbnMuY29tLypcIl1cclxuICAgIH1cclxuICBdXHJcbn1cclxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUE0VyxTQUFTLG9CQUFvQjtBQUN6WSxPQUFPLFdBQVc7QUFDbEIsU0FBUyxXQUFXOzs7QUNGcEI7QUFBQSxFQUNFLGtCQUFvQjtBQUFBLEVBQ3BCLE1BQVE7QUFBQSxFQUNSLFNBQVc7QUFBQSxFQUNYLGFBQWU7QUFBQSxFQUNmLFFBQVU7QUFBQSxJQUNSLGVBQWlCO0FBQUEsRUFDbkI7QUFBQSxFQUNBLGFBQWUsQ0FBQyxXQUFXLGFBQWEsV0FBVztBQUFBLEVBQ25ELGtCQUFvQixDQUFDLDRCQUE0QjtBQUFBLEVBQ2pELGlCQUFtQjtBQUFBLElBQ2pCO0FBQUEsTUFDRSxJQUFNLENBQUMsc0JBQXNCO0FBQUEsTUFDN0IsU0FBVyxDQUFDLDRCQUE0QjtBQUFBLElBQzFDO0FBQUEsRUFDRjtBQUNGOzs7QURYQSxJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUMxQixTQUFTLENBQUMsTUFBTSxHQUFHLElBQUksRUFBRSwyQkFBUyxDQUFDLENBQUM7QUFBQSxFQUNwQyxRQUFRO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixZQUFZO0FBQUEsSUFDWixLQUFLO0FBQUEsTUFDSCxNQUFNO0FBQUEsSUFDUjtBQUFBO0FBQUEsSUFFQSxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsRUFDVjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==
