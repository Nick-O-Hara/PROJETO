Proxy README

This small proxy forwards requests to archive.org and supplies CORS headers so a browser-based player like Ruffle can fetch SWF files.

Prerequisites:
- Node.js (14+)

Install and run:

1. Open PowerShell in the project root (c:\Users\profslabs\Desktop\PROJETO)
2. Run:
   npm init -y
   npm install express node-fetch@2 cors
3. Run the proxy:
   node proxy/server.js

Usage example:
- To fetch the SWF used in the page, use the proxy URL:
  http://localhost:8001/archive/blitzcranks-poro-roundup-v-0.9.11-hs/Blitzcrank%27s%20Poro%20Roundup%20V%200.9.11%20HS.swf

Then update the SWF URL in the page (or the player) to point to that proxy URL.
