ASHUTOSH & NITU — WEDDING GALLERY
================================

यह एक ready-to-upload static website है। इसमें अभी demo album cards और sample thumbnail paths हैं। आपकी असली तस्वीरें और MEGA links जोड़ने के बाद यह relatives के साथ share करने के लिए तैयार होगी।

A. पहले HDD पर master backup बनाएं
----------------------------------
1. 500 GB External HDD में "Ashutosh_Nitu_Wedding_2026" नाम का folder बनाएं।
2. उसमें Haldi, Mehndi, Sangeet, Wedding, Reception और Family folders बनाएं।
3. अपनी original photos को सही folder में copy करें।
4. Copy के बाद कुछ photos खोलकर check करें। Originals को delete न करें।

B. MEGA पर originals upload करें
---------------------------------
1. https://mega.io/ पर free account बनाएं।
2. MEGA में हर function का अलग folder बनाएं।
3. Free storage quota में जगह check करें। 18 GB upload करने पर लगभग 2 GB ही बचेंगे।
4. Upload पूरा होने के बाद हर folder का share link बनाएं।
5. Links को नीचे दिए गए config.js में paste करें।

C. Website में photos और links जोड़ें
-------------------------------------
1. ZIP extract करें।
2. config.js को Notepad या VS Code में खोलें।
3. हर album के downloadUrl में उसका MEGA folder link paste करें।
   उदाहरण:
   downloadUrl: "https://mega.nz/folder/...."

4. Thumbnail photos को matching folder में रखें:
   photos/haldi/thumbnail-01.jpg
   photos/haldi/thumbnail-02.jpg
   photos/mehndi/thumbnail-01.jpg
   आदि।

5. config.js में photos array में उन्हीं filenames को रखें।
6. बेहतर performance के लिए thumbnails को 300–600 px चौड़ा और लगभग 100–300 KB रखें।
7. Cover image लगाने के लिए album के cover field में thumbnail path लिखें, जैसे:
   cover: "photos/haldi/thumbnail-01.jpg"

D. Website को GitHub Pages पर free publish करें
-----------------------------------------------
1. https://github.com/ पर account बनाएं / sign in करें।
2. New repository बनाएं: ashutosh-nitu-wedding
3. Repository को Public रखें (GitHub Pages free plan के लिए)।
4. इस ZIP के अंदर की सभी files और folders repository के root में upload करें।
   ध्यान दें: index.html root में होना चाहिए, ZIP file को खुद repository में upload न करें।
5. Repository → Settings → Pages खोलें।
6. Build and deployment में "Deploy from a branch" चुनें।
7. Branch: main और folder: /(root) चुनकर Save करें।
8. कुछ मिनट बाद Pages URL दिखेगा, आमतौर पर:
   https://YOUR-USERNAME.github.io/ashutosh-nitu-wedding/
9. URL को incognito/private window में खोलकर test करें।

E. Relatives के साथ share करने से पहले
--------------------------------------
- Website link खोलकर सभी album cards check करें।
- हर download button पर सही MEGA folder खुल रहा है, यह check करें।
- Mobile phone पर website test करें।
- MEGA और GitHub links जिन्हें भी भेजेंगे, वे आगे भी share कर सकते हैं। केवल उन्हीं लोगों की photos रखें जिन्हें share करने की अनुमति है।

IMPORTANT LIMITATIONS
--------------------
- GitHub Pages पर पूरी 18 GB photo collection upload न करें। केवल website files और compressed thumbnails रखें।
- MEGA free storage / transfer limits और terms बदल सकते हैं। 18 GB free quota में फिट तो हो सकता है, लेकिन relatives के downloads एक साथ होने पर transfer quota limit आ सकती है।
- GitHub Pages public static hosting है। Website public URL पर होगी; इसे private family-only portal न समझें।
- HDD आपकी master copy रहेगी। Website या MEGA को अकेला permanent backup न मानें।
- Website में कोई वास्तविक फोटो या MEGA link पहले से शामिल नहीं है; उन्हें आपको जोड़ना होगा।
