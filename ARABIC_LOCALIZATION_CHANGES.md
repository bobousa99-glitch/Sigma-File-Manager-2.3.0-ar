## سجل تغييرات الترجمة العربية — Sigma File Manager 2.3.0

- يوثّق هذا الملف التغييرات الجديدة التي أُضيفت إلى المشروع لإتاحة واجهة عربية كاملة، مع الحفاظ على بنية المشروع واعتمادياته، وإصلاح اتجاه RTL في مكونات الواجهة.

- تاريخ التغييرات: 16–17 ديسمبر 2026

## نظرة عامة

- إضافة اللغة##*العربية** (`ar`) إلى قائمة لغات التطبيق، مع تفعيل الاتجاه من اليمين إلى اليسار (RTL).
- تمت الترجمة إلى العربية بالاعتماد على ملف الترجمة الألمانية `de.json`
- ترجمة كاملة لسجل التغييرات (Changelog) إلى العربية مع الحفاظ على بنية Markdown وروابط الفهرس ومسارات الصور.
- تضمنت الترجمة اصلاح في انعكاس النوافذ واللوحات في الواجهة (RTL) لتتناسب مع اتجاه القراءة إلى مكونات `reka-ui` باستخدام `ConfigProvider` في جذر التطبيق.
- لم تُعدَّل أي اعتمادات (Dependencies)؛ .


## الملفات المضافة الى مسار الترجمة وتسجيل اللغة وإصلاح اتجاه الواجهة.


| ترجمة عربية كاملة لملف  `ar.json`
مع الحفاظ على ترتيب المفاتيح والصيغة والمتغيّرات مثل `{count}` وعبارات ICU. الكلمات والمصطلحات التقنية الإنجليزية بقيت كما هي.
ترجمة عربية كاملة لسجل التغييرات: 11 إصدارًا و71 ميزة، مع الحفاظ على بنية وقائمة المحتويات ومسارات الصور والوسوم.
Markdown | `public/changelog/ar/changelog.md` | 

| `src/__tests__/app-text-direction.test.ts` | اختبار تحقق من تمرير اتجاه القراءة الصحيح (`rtl`/`ltr`) من جذر التطبيق إلى مكونات `reka-ui` (مثل `ScrollArea`). |

الملفات المعدلة

`src/localization/data.ts`

- استيراد ملف الترجمة العربية:

```ts
import ar from './messages/ar.json';
```

- تسجيل اللغة ضمن قائمة اللغات:

```ts
{
  name: 'العربية',
  locale: 'ar',
  isHumanReviewed: true,
  isRtl: true,
},
```

- إضافة تعيين اللغة العربية لتنسيق التواريخ والأرقام:

```ts
export const dayjsLocaleMapping: Record<AppLocale, string> = {
  // ...
  ar: 'ar',
};

export const intlLocaleMapping: Record<AppLocale, string> = {
  // ...
  ar: 'ar',
};
```

## `src/localization/plural-rules.ts`

- إضافة قاعدة الجمع العربية وتسجيلها في `pluralRules`:

```ts
function ar(choice: number, choicesLength: number) {
  if (choice === 0) {
    return 0;
  }

  if (choice === 1) {
    return 1;
  }

  return choicesLength <= 2 ? Math.max(0, choicesLength - 1) : 2;
}

export const pluralRules = {
  ru,
  sl,
  ar,
};
```

## `src/utils/date-time.ts`

- تحميل لغة dayjs العربية:

```ts
import 'dayjs/locale/ar';
```

## `src/app.vue`

- إحاطة جذر التطبيق بمزوّد الإعدادات `ConfigProvider` من `reka-ui` وتمرير اتجاه القراءة إليه:

```ts
import { ConfigProvider } from 'reka-ui';
import { useTextDirection } from '@/composables/use-text-direction';

const { textDirection } = useTextDirection();
```

```vue
<ConfigProvider :dir="textDirection">
  <component :is="layoutComponent" />
</ConfigProvider>
```

 ## إصلاح اتجاه RTL والتحجيم المعكوس

# -الإصلاح

- تمرير `textDirection` (`rtl`/`ltr`) عبر `ConfigProvider` في `src/app.vue`، فأصبحت جميع مكونات `reka-ui` (بما فيها `ScrollArea` و`SplitterGroup`) تعمل بالاتجاه الصحيح، وتتطابق حسابات السحب مع اتجاه التخطيط المرئي.
- أُضيف اختبار `app-text-direction.test.ts` يتحقق من أن مكونات `reka-ui` تستقبل `dir="rtl"` للعربية و`dir="ltr"` للغات الأخرى.

## تفاصيل الترجمة
- تمت الترجمة بالاعتماد على ملف الترجمة الالمانية `de.json`.
- عدد مفاتيح `ar.json` يساوي عدد مفاتيح `de.json` تمامًا:##*1141 مفتاحًا**.
- تم الحفاظ على جميع المتغيّرات النائبة (Placeholders) وعبارات ICU بصيغتها الأصلية.
- بقي المصطلح التقني الإنجليزي كما هو عند عدم وجود مقابل عربي دقيق أو عند كونه اسمًا تقنيًا (أسماء الملفات، الأوامر، صيغ الملفات، إلخ).
- تمت ترجمة سجل التغييرات مع الحفاظ على:
  - بنية العناوين `##` / `##` كما يتوقعها محلّل التطبيق.
  - الأسطر الفارغة وعدد الأسطر مقارنة بالأصل الألماني.
  - مسارات الصور والوسوم وكتل الشيفرة.
  - روابط قائمة المحتويات، مع توليدها لتطابق العناوين المترجمة.

## ما لم يتغيّر

- ملف اللغة الالمانية بقي كمآ هو ولم يتغير`de.json` وجميع ملفات اللغات الأخرى.
- `package.json` و`package-lock.json`.
- `src-tauri/Cargo.toml` و`src-tauri/Cargo.lock` والاعتماديات.
- منطق إدارة الملفات والتبويبات والإعدادات والواجهات البرمجية لم يتغيّر؛ التعديل البرمجي الوحيد في `src/app.vue` هو تمرير اتجاه القراءة إلى `reka-ui`.
- لم تُضف أي حزم جديدة.

## التحقق والاختبارات

- نجحت جميع الاختبارات:##*203 ملف اختبار و1500 اختبار** (منها اختباران جديدان لاتجاه التطبيق).
- نجح فحص TypeScript: `npm run ts`.
- نجح ESLint للملفات المعدلة والمضافة: `npx eslint src/app.vue src/__tests__/app-text-direction.test.ts --max-warnings 0`.
- نجح بناء الإنتاج: `npm run build` (ضمن بناء Tauri).
- تم التحقق من تحميل `/changelog/ar/changelog.md` عبر `useChangelog` للغة `ar`.
- تم التحقق من تطابق بنية سجل التغييرات العربي مع الأصل الألماني (العناوين، الإصدارات، الميزات، الأسطر الفارغة)، وخلوّه من بقايا الحروف الألمانية.
- تم التحقق من تطابق بصمات SHA-256 لملفات الترجمة بين المشروع والنسخة المستخدمة في البناء.
- تم التحقق عبر الاختبار الجديد من أن `ConfigProvider` يمرّر `dir="rtl"` إلى مكونات `reka-ui` عند اختيار العربية.

## البناء والتثبيت

- أُعيد بناء مثبّت Windows 64-bit (Tauri + NSIS) بنجاح بعد إصلاح اتجاه RTL واعتماد `isHumanReviewed: true`.
- اسم الملف: `Sigma File Manager_2.3.0_x64-setup.exe`
- الحجم: 17,362,994 بايت (حوالي 16.56 ميغابايت)
- SHA-256: `7278F00ECB7DD6B88FCC240AD73AF1B3AF0C8AD752AD059F99F1A9A0563F5AB7`
- المثبّت غير موقّع رقميًا لأنه بُني محليًا، لذا قد يظهر تحذير SmartScreen عند التشغيل.
- لا يحتوي هذا الأرشيف المضغوط على أي نواتج بناء (`dist` أو `target` أو `node_modules`)، بل على المصدر النظيف فقط. لإعادة البناء من المصدر:

```bash
npm ci
npm run tauri:build
```


#- الترخيص: GNU GPL v3.0 or later، بما يتوافق مع ترخيص المشروع الأصلي.

## English summary

This update adds full Arabic (`ar`) localization to Sigma File Manager 2.3.0 and fixes RTL resizing:

- Added `src/localization/messages/ar.json` (1141 keys, same structure as `de.json`).
- Added Arabic changelog at `public/changelog/ar/changelog.md`.
- Registered Arabic in `src/localization/data.ts` (including RTL, `isHumanReviewed: true`, and date/number locale mappings).
- Added Arabic plural rules in `src/localization/plural-rules.ts`.
- Loaded the Arabic dayjs locale in `src/utils/date-time.ts`.
- Wrapped the app root in reka-ui `ConfigProvider :dir="textDirection"` in `src/app.vue`, so reka-ui primitives inherit RTL instead of forcing LTR. This fixes inverted horizontal resizing in file lists, columns, the info panel, and split view.
- Added `src/__tests__/app-text-direction.test.ts` to verify RTL/LTR propagation to reka-ui primitives.

No dependencies or other locales were changed. All 203 test files / 1500 tests, type checking, linting, and the production build pass. The archive contains source files only (no `node_modules`, `dist`, or Rust `target` directories).

## - مصدر للمشروع : https://github.com/aleksey-hoffman/sigma-file-manager/tree/main
## https://github.com/aleksey-hoffman
