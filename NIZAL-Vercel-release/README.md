# NIZAL على Vercel

تحتوي الحزمة على مجلدين مستقلين

- vercel-frontend لواجهة اللعبة على Vercel.
- netlify-backend لخادم الساحة الجماعية على Netlify.

## 1. نشر الخادم

ارفع محتويات netlify-backend إلى مستودع GitHub مستقل، ثم اربطه بمشروع في Netlify. اتبع ملف NETLIFY-DEPLOY.md داخل المجلد. يلزم أن تتوفر خدمة Netlify Server في حسابك.

بعد النشر، احتفظ بعنوان الموقع، مثل https://my-nizal.netlify.app

## 2. نشر الواجهة

ارفع محتويات vercel-frontend إلى مستودع GitHub مستقل. في Vercel اختر Add New ثم Project واستورد المستودع.

في Environment Variables أضف المتغير التالي قبل البناء

    NIZAL_WS_URL=wss://my-nizal.netlify.app/ws

استبدل اسم الموقع بعنوان مشروعك الفعلي. اختر Production و Preview إذا كنت تريد تشغيل المعاينات أيضًا. ثم اضغط Deploy. إعدادات البناء موجودة في vercel.json وتستخدم Node.js 24.

إذا غيرت العنوان لاحقًا، أعد النشر لتطبيق القيمة الجديدة.

## التشغيل المحلي

من مجلد vercel-frontend استخدم Node.js 24 وشغّل

    npm ci
    npm test

ولبناء الواجهة محليًا بعد تشغيل خادم Netlify على المنفذ 8895

    $env:NIZAL_WS_URL="ws://localhost:8895/ws"
    npm run build

الناتج داخل dist. لتجربة اللعب الجماعي افتح الواجهة عبر خادم ملفات محلي.

## حدود هذه النسخة

تستضيف Vercel الواجهة ويستضيف Netlify خادم اللعب الجماعي المشترك. نشر الواجهة وحدها دون عنوان خادم عامل لا يكفي. قد تترتب رسوم تشغيل على Netlify حسب الخطة والاستهلاك.

نجح البناء المحلي واختبارات إعداد الواجهة، واتصل عميلان محليان بالساحة نفسها. لم يُجر نشر فعلي على Vercel أو Netlify ولم يُختبر حمل 24 لاعبًا.
