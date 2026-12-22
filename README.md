# NexaPulse Hub: Deploy Guide

## 1. GitHub
- Naya repository banao (naam: nexapulse-uzmadanish-ai).
- Zip extract karo, aur andar ki files (index.html, assets/, styles.css, app.js, _headers, verification files) repo ke ROOT par upload karo.

## 2. Cloudflare Pages (free)
- Cloudflare dashboard me Pages section kholo, "Create project" aur "Connect to Git" chuno.
- Apna GitHub repo select karo.
- Project name: nexapulse-uzmadanish-ai (URL banega: https://nexapulse-uzmadanish-ai.pages.dev).
- Build command khali chhodo. Build output directory: / (root).
- Deploy karo. Iske baad har GitHub push par site auto update hogi.

## 3. Placeholder file
- assets/quantum-vs-classical.svg: temporary diagram. Original PNG mile to assets/ me rakho aur index.html aur quantum-ai.html me path ".png" kar do.

## 4. Ads (Adsterra)
- Native Banner: bottom par (footer se pehle), live.
- Footer me Banner 300x250: live.
- Social Bar: live, </body> se upar.
- Popunder: nahi lagaya.
- Sticky "All-3 Bundle" button: desktop par bottom-left, mobile par hidden (Social Bar se clash na ho).

## 5. Search Console (Google, Yandex, Bing)
- Deploy ke baad ye 3 links browser me khol kar check karo, text dikhna chahiye:
  - https://nexapulse-uzmadanish-ai.pages.dev/googlea3f18a4836cd5d68.html
  - https://nexapulse-uzmadanish-ai.pages.dev/yandex_cd4079f56f5232a1.html
  - https://nexapulse-uzmadanish-ai.pages.dev/BingSiteAuth.xml
- Google Search Console: property add karo (URL: https://nexapulse-uzmadanish-ai.pages.dev/), HTML file method se verify karo, phir Sitemaps me sitemap.xml submit karo.
- Yandex Webmaster: site add karo, HTML file method se verify karo (ya meta tag), phir Sitemap files me sitemap.xml add karo.
- Bing Webmaster Tools: site add karo, XML file method se verify karo (ya Google Search Console se import karo), phir Sitemaps me sitemap.xml add karo.
- Google Search Console me URL Inspection me homepage check karke "Request indexing" dabao.
