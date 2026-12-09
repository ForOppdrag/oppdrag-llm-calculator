import {defineConfig} from '@playwright/test';
export default defineConfig({
  testDir:'./browser',
  workers:1,
  retries:0,
  use:{browserName:'chromium',headless:true},
  webServer:{command:'python3 -m http.server 8000 --bind 127.0.0.1',url:'http://127.0.0.1:8000/',reuseExistingServer:false,timeout:30000}
});
