# شات زوزو العرب

## 1) قواعد Firebase (مهم — بدونها لن يعمل)
Firebase Console ← Realtime Database ← Rules ← الصق محتوى `database.rules.json` ← Publish.

## 2) الرفع على GitHub
ارفع كل الملفات (index.html, robots.txt, sitemap.xml, database.rules.json) إلى المستودع ثم Settings ← Pages ← main / root.

## 3) المالك
أول شخص يدخل بأي اسم ويضغط على صورته ← «إنشاء عضويه» يصبح **المالك** تلقائياً ويظهر له «لوحة الإدارة» في القائمة (☰). سجّل أنت أولاً فور الرفع.

## 4) أرشفة جوجل
1. افتح robots.txt و sitemap.xml واستبدل `https://USERNAME.github.io/REPO/` برابط شاتك الحقيقي.
2. https://search.google.com/search-console ← أضف الموقع (URL prefix) ← اختر التحقق بوسم HTML ← الصق الوسم في index.html مكان التعليق `google-site-verification`.
3. Sitemaps ← أضف `sitemap.xml`.
4. فحص عنوان URL (URL Inspection) ← الصق رابط الشات ← «طلب الفهرسة».
الظهور في جوجل لا يكون فورياً (من ساعات إلى أيام) لكن هذه أسرع طريقة.
لتغيير الوصف: لوحة الإدارة ← «وصف الشات» ← احفظ، ثم انسخ الوسوم والصقها في index.html لتظهر لجوجل بشكل أسرع.
