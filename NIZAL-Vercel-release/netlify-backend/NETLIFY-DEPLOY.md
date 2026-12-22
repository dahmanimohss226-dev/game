# نشر NIZAL على Netlify

## الطريقة الموصى بها

1. ارفع محتويات هذا المجلد إلى مستودع GitHub، مع إبقاء `netlify.toml` و `.nvmrc` في جذر المستودع.
2. في Netlify اختر إضافة مشروع من مستودع Git واربط المستودع.
3. استخدم جذر المستودع، وأمر البناء `npm run check && npm test`، ومجلد النشر `public`. الإعدادات موجودة في `netlify.toml`.
4. تأكد من توفر Netlify Server في خطتك، ثم ابدأ النشر.
5. افتح رابط المشروع وجرّب دخول لاعبين من متصفحين مختلفين.

تستخدم النسخة Node.js 24 وخادمًا واحدًا في فرانكفورت للحفاظ على الساحة المشتركة في الذاكرة. يمكن تعديل المنطقة في `netlify.toml`. توفر Netlify Server وتكلفته يخضعان لخطة الحساب واستهلاك التشغيل.

## النشر باستخدام CLI

بعد تثبيت Node.js 24 و Netlify CLI 27.17 أو أحدث، نفّذ من جذر المشروع

```powershell
npm ci
netlify login
netlify link
netlify deploy
```

بعد مراجعة المعاينة، يمكن النشر إلى الموقع الأساسي باستخدام `netlify deploy --prod`.

رفع مجلد `public` وحده لا يشغّل خادم اللعب الجماعي. استخدم نشر المشروع الكامل عبر Git أو CLI.

## التشغيل المحلي

```powershell
npm ci
netlify dev
```

افتح العنوان الذي يظهر في الطرفية. يمكن استخدام `npm run dev` إذا كان Netlify CLI مثبتًا في موقع يعثر عليه المشغّل أو كان `NETLIFY_CLI_PATH` يشير إلى ملف `bin/run.js`.

## التحقق

نجح بناء Netlify المحلي، ونجحت الاختبارات الـ19. نجح اتصال WebSocket محلي واستقبال تحديثات اللعبة. لم يُنفّذ نشر فعلي إلى حساب Netlify أو اختبار تحميل بـ24 لاعبًا.

روابط مرجعية
- https://docs.netlify.com/build/server/get-started/
- https://docs.netlify.com/build/server/configuration/
