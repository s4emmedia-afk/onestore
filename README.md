# One Store — نسخة السيرفر وقاعدة البيانات

هذي النسخة الكاملة: موقع + خادم (Node.js) + قاعدة بيانات (PostgreSQL) + دخول حقيقي بـ **ديسكورد** و **Google** + طلبات وفواتير ومحفظة محفوظة بالكامل في قاعدة البيانات.

---

## 1) الملفات وما تفعله

```
one-store-server/
├── server.js              ← الخادم: الدخول، الطلبات، المحفظة، الإدارة، قاعدة البيانات
├── package.json           ← المكتبات وأوامر التشغيل
├── package-lock.json      ← نسخ ثابتة من المكتبات (لا تحذفه)
├── render.yaml            ← إعداد Render التلقائي (الخادم + قاعدة البيانات)
├── .env.example           ← قائمة المتغيرات السرية (انسخها إلى .env محلياً)
├── .gitignore             ← يمنع رفع .env و node_modules إلى GitHub
├── scripts/
│   └── smoke-test.mjs     ← اختبار تلقائي يتأكد أن كل شيء يعمل
└── public/                ← الواجهة (ما يراه الزائر)
    ├── index.html         ← هيكل الصفحة (لا تحتاج تعديله غالباً)
    ├── styles.css         ← الألوان والتنسيق والحركات
    ├── app.js             ← منطق الواجهة (السلة، الدفع، الفواتير...)
    ├── config.js          ← إعدادات الربط: Client IDs ووضع التشغيل
    └── data/
        └── catalog.json   ← ⭐ كل المنتجات والأسعار والأقسام والكوبونات والسياسات
```

**القاعدة الذهبية:** أي تعديل على المنتجات أو الأسعار أو السياسات يكون في `public/data/catalog.json` فقط. لا تحتاج تلمس الكود.

---

## 2) تعديل المتجر بدون كود (catalog.json)

### أ) تعديل سعر أو مدة
ابحث عن المنتج واعدل الرقم داخل `plans`. كل باقة هكذا:
```json
["شهر", 99, 129, 30]
```
- `"شهر"` = اسم الباقة الظاهر
- `99` = السعر الحالي بالريال
- `129` = السعر قبل الخصم (اكتب `null` إذا ما فيه خصم)
- `30` = عدد أيام الاشتراك (اكتب `0` للخدمات غير المحدودة بالمدة)

### ب) إضافة منتج جديد
انسخ منتجاً موجوداً والصق الكائن داخل `"PRODUCTS": [ ... ]` مع الفاصلة:
```json
{
  "id": "p9",
  "cat": "boosts",
  "icon": "bolt",
  "name": "بوست سيرفر",
  "brand": "One Boost",
  "badge": "جديد",
  "rate": 4.9,
  "rv": 10,
  "desc": "وصف المنتج يظهر في صفحة التفاصيل.",
  "feat": ["ميزة أولى", "ميزة ثانية"],
  "plans": [["شهر", 99, null, 30]]
}
```
- `id` لازم يكون **فريد** (لا يتكرر)
- `cat` لازم يطابق **id** قسم موجود في `CATS`
- `icon` من القائمة المتاحة (الموضحة في القسم 6)

### ج) إضافة قسم جديد
أضف سطراً في `CATS` بهذا الشكل: `["games", "الألعاب", "gift"]`
- الأول: معرّف فريد بالإنجليزي
- الثاني: الاسم الظاهر
- الثالث: أيقونة من القائمة المتاحة
ثم أضف منتجات بنفس `cat`.

### د) الكوبونات
```json
"COUPONS": { "MATAZ10": 10, "WELCOME": 15, "RAMADAN20": 20 }
```
الرقم هو نسبة الخصم %.

### هـ) السياسات والشروط
كل سياسة لها: `id` و `t` (العنوان) و `s` (الوصف القصير) و `items` (قائمة بنود: `[ "العنوان", "النص" ]`) و `hint` (ملاحظة مميزة).
**تنبيه:** النصوص الحالية عامة، راجعها مع مختص قبل النشر.

### و) بعد أي تعديل
1. احفظ الملف.
2. ارفع التغيير إلى GitHub (أو Render يعيد النشر تلقائياً عند الرفع).
3. تحقق من JSON بموقع https://jsonlint.com قبل الرفع، أي فاصلة ناقصة تكسر الموقع.

---

## 3) التشغيل على جهازك (اختياري للتجربة)

المطلوب: Node.js 20 أو أحدث، وPostgreSQL.

```bash
npm ci
cp .env.example .env          # ثم عدّل القيم داخله
# ضع في .env:  DATABASE_URL=postgres://user:pass@localhost:5432/onestore  و PGSSL=false
export $(grep -v '^#' .env | xargs)
npm start
```
افتح: http://localhost:3000

للتأكد أن كل شيء يعمل:
```bash
npm test
```
يجب أن ترى "نجح 18 اختبار".

---

## 4) النشر على Render (الخطوات بالترتيب)

### الخطوة 1: ارفع الكود إلى GitHub
1. أنشئ حساباً على https://github.com ثم مستودعاً جديداً (Private).
2. ارفع محتويات مجلد `one-store-server` (بدون `node_modules` و `.env`).

### الخطوة 2: أنشئ الخدمة عبر Blueprint
1. سجّل في https://render.com واربط حساب GitHub.
2. من لوحة Render اختر **New → Blueprint** واختر المستودع.
3. Render يقرأ `render.yaml` وينشئ لك:
   - خدمة ويب باسم `one-store`
   - قاعدة بيانات باسم `one-store-db`
4. اضغط **Apply**.

### الخطوة 3: املأ المتغيرات (Environment)
من صفحة الخدمة `one-store` → **Environment**:
| المتغير | القيمة |
|---|---|
| `BASE_URL` | رابط موقعك، مثال: `https://onestore.onrender.com` (ثم غيّره للدومين لاحقاً) |
| `DISCORD_CLIENT_ID` | من الخطوة 8 |
| `DISCORD_CLIENT_SECRET` | من الخطوة 8 |
| `GOOGLE_CLIENT_ID` | من الخطوة 9 |
| `GOOGLE_CLIENT_SECRET` | من الخطوة 9 |
| `ADMIN_TOKEN` | تم توليده تلقائياً، انسخه واحفظه في مكان آمن |
`DATABASE_URL` يُملأ تلقائياً من قاعدة البيانات.

بعد الحفظ يعيد Render النشر. افتح `https://رابطك/healthz` ويجب أن ترى `ok`.

### الخطوة 4: تأكد من الاتصال
افتح `https://رابطك/api/catalog` ويجب أن ترى بيانات المنتجات بصيغة JSON.

> ملاحظة: الخطة المجانية تنام بعد 15 دقيقة من عدم الاستخدام، فأول زيارة قد تأخذ 30-50 ثانية. للإنتاج اختر خطة Starter أو أعلى، وقاعدة البيانات المجانية تنتهي بعد 30 يوماً.

---

## 5) ربط الدومين الخاص بك

1. اشترِ الدومين من أي مزود (مثال: Namecheap أو GoDaddy أو سجل محلي).
2. في Render: خدمة `one-store` → **Settings → Custom Domains → Add Custom Domain**.
3. اكتب الدومين، مثال `www.yourdomain.com` أو `yourdomain.com`.
4. Render يعرض لك سجلات DNS، أضفها عند مزود الدومين:
   - للنطاق الفرعي (www): سجل **CNAME** يشير إلى الرابط الذي يعطيه Render.
   - للنطاق الجذري (بدون www): سجل **A** بالـ IP الذي يعطيه Render (أو ALIAS/ANAME إن كان مزودك يدعمه).
5. انتظر حتى يصبح الدومين "Verified" وتُصدر شهادة SSL تلقائياً (من دقائق إلى ساعة).
6. غيّر متغير `BASE_URL` إلى `https://www.yourdomain.com` (بدون / في الآخر) واحفظ.
7. **مهم جداً:** حدّث روابط إعادة التوجيه في Discord و Google (الخطوات 8 و 9) لتطابق الدومين الجديد، وإلا يفشل الدخول.

---

## 6) ربط ديسكورد خطوة بخطوة

1. افتح https://discord.com/developers/applications واضغط **New Application**، واكتب اسم المتجر.
2. من القائمة الجانبية اختر **General Information**، وانسخ **Application ID**. هذا هو `DISCORD_CLIENT_ID`.
3. اختر **OAuth2** من القائمة الجانبية.
4. في قسم **Client Secret** اضغط **Reset Secret** ثم انسخ القيمة فوراً. هذا هو `DISCORD_CLIENT_SECRET` (تظهر مرة واحدة فقط).
5. في قسم **Redirects** اضغط **Add Redirect** وأضف:
   ```
   https://www.yourdomain.com/auth/discord/callback
   ```
   أضف أيضاً للتجربة المحلية: `http://localhost:3000/auth/discord/callback`
6. احفظ التغييرات (Save Changes).
7. ضع `DISCORD_CLIENT_ID` و `DISCORD_CLIENT_SECRET` في Render واحفظ.
8. جرّب: افتح موقعك → **دخول** → **الدخول بحساب ديسكورد** → وافق على الصلاحيات. يرجعك للموقع وأنت مسجّل.

**ملاحظات:**
- الصلاحيات المطلوبة: `identify` (الاسم والصورة) و `email` (البريد). المستخدم لازم يكون عنده بريد مفعّل في ديسكورد.
- لا تضع الـ Client Secret في الكود أو في `config.js`. يبقى فقط في Render.

---

## 7) ربط Google خطوة بخطوة

1. افتح https://console.cloud.google.com وأنشئ **مشروعاً جديداً** (New Project) باسم المتجر.
2. من القائمة اختر **APIs & Services → OAuth consent screen**:
   - User Type: **External** ثم Create.
   - App name: اسم المتجر، و User support email: بريدك.
   - Scopes: أضف `openid` و `.../auth/userinfo.email` و `.../auth/userinfo.profile` (أو اختر email و profile).
   - Test users: أضف بريدك وبريد من يجرّب الدخول (وهو ضروري طالما التطبيق في وضع Testing).
   - احفظ.
3. من **APIs & Services → Credentials** اضغط **Create Credentials → OAuth client ID**:
   - Application type: **Web application**.
   - Authorized JavaScript origins: `https://www.yourdomain.com`
   - Authorized redirect URIs: `https://www.yourdomain.com/auth/google/callback`
   - للتجربة المحلية أضف أيضاً: `http://localhost:3000/auth/google/callback`
4. اضغط Create، وانسخ **Client ID** (هذا `GOOGLE_CLIENT_ID`) و **Client secret** (هذا `GOOGLE_CLIENT_SECRET`).
5. ضعهما في Render واحفظ.
6. جرّب: **دخول** → **الدخول بحساب Google** → اختر حسابك. يرجعك للموقع مسجّلاً.
7. عند الجاهزية للعموم: من OAuth consent screen اضغط **Publish App** (قد تحتاج مراجعة من Google إذا طلبت صلاحيات حساسة، وصلاحيات email و profile الأساسية لا تحتاج مراجعة عادة).

---

## 8) إدارة الطلبات والشحن (من جهازك بالأوامر)

استبدل `YOUR_DOMAIN` بدومينك و `YOUR_TOKEN` بقيمة `ADMIN_TOKEN`:

```bash
# الطلبات التي تنتظر المراجعة
curl -H "x-admin-token: YOUR_TOKEN" https://YOUR_DOMAIN/api/admin/orders

# قبول طلب (بعد التحقق من الدفع أو إيصال التحويل)
curl -X POST -H "x-admin-token: YOUR_TOKEN" https://YOUR_DOMAIN/api/admin/orders/OS-26-01002/accept

# طلبات شحن المحفظة المعلّقة
curl -H "x-admin-token: YOUR_TOKEN" https://YOUR_DOMAIN/api/admin/topups

# قبول شحن محفظة (الرقم من القائمة السابقة)
curl -X POST -H "x-admin-token: YOUR_TOKEN" https://YOUR_DOMAIN/api/admin/topups/3/accept
```
عند قبول الطلب يتحول الحالة إلى "مدفوعة" تلقائياً عند الزائر خلال 8 ثوانٍ، ويظهر له إشعار.

---

## 9) أمن الدفع (مهم قبل الإطلاق الحقيقي)

- الواجهة **لا ترسل** رقم البطاقة إلى الخادم، ولا يُخزَّن أي رقم بطاقة. لكن لن يُخصم فعلياً شيء حتى تربط **بوابة دفع** معتمدة في السعودية (مثل Moyasar أو HyperPay أو Tap). ربطها يتم في `server.js` داخل مسار `POST /api/orders` وهذا يحتاج تعديلاً برمجياً، أقدر أكتبه لك.
- التحويل البنكي: الطلب يبقى "قيد المراجعة" حتى تتأكد من الحوالة وتقبلها بالأمر أعلاه.
- لا تشارك `ADMIN_TOKEN` مع أحد، وإذا تسرّب غيّره من Render فوراً.

---

## 10) استكشاف الأخطاء الشائعة

| المشكلة | السبب والحل |
|---|---|
| الصفحة تظهر "تعذّر تحميل المنتجات" | ملف `catalog.json` فيه خطأ JSON. تحقق من الفواصل بموقع jsonlint |
| الخادم يتوقف مباشرة مع "DATABASE_URL غير موجود" | أضف المتغير في Render أو في `.env` |
| خطأ SSL عند الاتصال بالقاعدة | ضع `PGSSL=false` للاتصال الداخلي، أو `PGSSL=true` للخارجي |
| Google يعرض `redirect_uri_mismatch` | رابط الـ callback في Google لا يطابق `BASE_URL` بالحرف (https، الدومين، بدون / في الآخر) |
| Discord يعرض رسالة "Invalid OAuth2 redirect_uri" | نفس المشكلة في قسم Redirects بـ Discord |
| بعد الدخول يرجعك للموقع بدون تسجيل | تأكد أن `BASE_URL` بـ https مطابق للدومين، لأن الكوكيز تحتاج Secure على https |
| `invalid_client` | Client ID أو Secret غلط، أو نسختهما بمسافة زائدة |
| أول زيارة بطيئة جداً | الخطة المجانية تستيقظ من النوم، الزيارات اللاحقة سريعة |

---

## 11) الواجهة: تحويلها لنسخة الموقع الثابت (إن احتجت)
انظر ملف `README` في مجلد `one-store-static`.

---

## 12) ما هو موجود وما هو ناقص (بصراحة)
**موجود ومُختبَر:** كتالوج قابل للتعديل، تسعير على الخادم، سلة وكوبونات، هدايا، طلبات وفواتير بالرقم التسلسلي، محفظة وشحن بقبول إداري، دخول حقيقي بديسكورد وGoogle عبر OAuth، جلسات آمنة في قاعدة البيانات، لوحة إدارة بالتوكن (أوامر)، اختبار تلقائي من 18 خطوة.

**ناقص يحتاج قراراً منك:** بوابة دفع حقيقية، إرسال بريد للفواتير، لوحة إدارة بواجهة رسومية (حالياً بالأوامر)، رفع صور المنتجات من لوحة (حالياً تضع رابط الصورة في الكتالوج).
