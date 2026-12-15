# REWIND — LIVE CONTROL EDITION (YLY)

محاكاة تنظيمية تفاعلية لفريق **YLY (Youth Leading Youth)** بستايل غرفة كنترول البث المباشر (Mobile-First)، مبنية بـ HTML5 / CSS3 / Vanilla JavaScript فقط وجاهزة للرفع المباشر على Vercel أو GitHub Pages مع ربط تلقائي مع Google Sheets.

---

## خطوات التشغيل والربط (في 3 خطوات)

### 1. تجهيز Google Sheet وربط `Code.gs`
1. افتح Google Sheets جديد، وأنشئ تبويباً باسم **`السجل`** (أو اتركه وسيتم إنشاؤه تلقائياً عند أول إرسال).
2. من القائمة العلوية اختر **Extensions ← Apps Script**.
3. احذف الكود الافتراضي والصق محتوى ملف [`Code.gs`](./Code.gs) بالكامل، ثم اضغط **Save**.
4. اضغط **Deploy ← New deployment ← Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. انسخ رابط الـ Web App (`/exec`).

### 2. وضع رابط الـ Apps Script داخل `app.js`
1. افتح ملف [`app.js`](./app.js).
2. في السطر الأول، استبدل القيمة في المتغير التالي بالرابط الذي نسخته:
   ```js
   const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/XXXX/exec";
   ```

### 3. الرفع المباشر على Vercel (أو GitHub Pages)
1. ارفع مجلد المشروع كاملاً (بما فيه ملفات `index.html`, `styles.css`, `app.js` وجميع ملفات الصور واللوجوهات) إلى GitHub أو مباشرة عبر **Vercel CLI / Dashboard**:
   - **Vercel:** اختر **Add New Project** واربط المستودع (Framework Preset: `Other`، وبدون أي Build Command).
   - **GitHub Pages:** من إعدادات المستودع **Settings ← Pages** اختر الفرع `main` والمجلد `/root`.
2. شارك الرابط مع الفريق على جروب الواتساب!
