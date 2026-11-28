# موقع وتطبيق إعمار للمقاولات العامة والتوريدات

موقع ثنائي اللغة (عربي / English) يعمل أيضاً كتطبيق قابل للتثبيت (PWA) على iOS وAndroid.

## الملفات
| الملف | الوظيفة |
|---|---|
| `src/site.js` | **مصدر الموقع**: بيانات الشركة `SITE`، المشروعات `PROJECTS`، النصوص، ومحتوى صفحات الخدمات `DETAILS` |
| `src/body.html` | هيكل الصفحات |
| `src/build.py` | يبني كل الصفحات الثابتة (عربي + `/en/`) والعناوين والـ Schema وsitemap |
| `index.html`، `marble/…`، `services/…`، `en/…` | صفحات مُولّدة — **لا تعدّلها يدوياً**، عدّل `src/` ثم أعد البناء |
| `assets/` | ملفات التنسيق والسكريبت |
| `manifest.webmanifest` | تعريف التطبيق (الاسم، الأيقونات، الألوان) |
| `sw.js` | يجعل التطبيق يعمل بسرعة وبدون إنترنت. **غيّر `VERSION` عند كل تحديث** |
| `icons/` | أيقونات التطبيق |
| `og-image.png` | صورة المشاركة على واتساب وفيسبوك |
| `sitemap.xml` / `robots.txt` | لمحركات البحث (ارفع sitemap في Google Search Console) |
| [`docs/seo-keyword-plan.md`](docs/seo-keyword-plan.md) | خطة الكلمات المفتاحية والظهور على جوجل — العناوين والأوصاف المطبّقة في الموقع مأخوذة منها |

## تعديل الموقع وإعادة البناء
```
pip install playwright && playwright install chromium
python3 src/build.py
```
عند ربط دومين خاص: غيّر `root` إلى `"/"` و`domain` إلى الدومين في `src/site.js`، ثم أعد البناء.

## التثبيت على الموبايل
- **Android (Chrome):** افتح رابط الموقع ← ستظهر رسالة «تثبيت» أو من القائمة ⋮ ← «تثبيت التطبيق».
- **iPhone (Safari):** افتح الرابط ← زر المشاركة ⬆︎ ← «إضافة إلى الشاشة الرئيسية».

> التطبيق يحتاج أن يكون الموقع منشوراً على رابط https (مثل GitHub Pages).

## النشر على Google Play وApp Store
1. فعّل GitHub Pages للريبو (Settings ← Pages ← Branch: `main` / root).
2. ادخل على https://www.pwabuilder.com وضع رابط الموقع.
3. **Android:** اختر Package for stores ← Android ← حمّل ملف `.aab` وارفعه على Google Play Console (رسوم حساب المطوّر لمرة واحدة).
4. **iOS:** اختر iOS ← حمّل مشروع Xcode ← افتحه على جهاز Mac وارفعه عبر App Store Connect (يتطلب حساب Apple Developer باشتراك سنوي).
