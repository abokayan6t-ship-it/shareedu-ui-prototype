# ShareEdu UI Prototype

واجهة نموذجية (Prototype) حديثة لنظام **ShareEdu** باللغة العربية (`RTL`)، مبنية بمعمارية معيارية (**Modular Component Architecture**) تفصل كل خدمة عن الأخرى في ملفات CSS وJS مستقلة بحيث تستطيع أي مدرسة أخذ جزء محدد فقط دون سحب تنسيقات أو أكواد الأجزاء الأخرى.

## هيكل المشروع

```text
shareedu-ui-prototype/
├── index.html                           # لوحة المشرف التربوي (تجمع كل الوحدات)
├── schedule.html                        # صفحة الجدول التفاعلي والبدلاء والطباعة
├── styles/
│   ├── tokens.css                       # الألوان الثابتة، الخطوط، والحركات الأساسية
│   ├── layout.css                       # هيكل الصفحة العام (.app-shell, .main, footer)
│   └── components/
│       ├── sidebar-topbar.css           # القائمة الجانبية الزجاجية والشريط العلوي
│       ├── drawer-toast.css             # الدرج الجانبي المنزلق وإشعارات Toast
│       ├── hero-strip.css               # شريط الترحيب ومؤشرات الأداء السريعة
│       ├── bento-tools.css              # خدمة: أدوات الإشراف المركّزة (3×3)
│       ├── urgent-tasks.css             # خدمة: مهام اليوم العاجلة للمشرف (مستقل)
│       ├── comm-hub.css                 # خدمة: مركز التواصل الموحّد (مستقل)
│       ├── perf-hub.css                 # خدمة: جدول الأداء والمخطط البياني ApexCharts
│       └── schedule-widgets.css         # خدمة: جدول الحصص والمودال وطباعة A4
├── scripts/
│   ├── core.js                          # النواة المشتركة (الدرج، Toast، القائمة الجانبية، تحميل GSAP)
│   ├── bento-tools.js                   # منطق أدوات الإشراف المركّزة (Null-Safe)
│   ├── urgent-tasks.js                  # منطق مهام اليوم العاجلة (Null-Safe)
│   ├── comm-hub.js                      # منطق مركز التواصل الموحّد (Null-Safe)
│   ├── perf-hub.js                      # منطق جدول الأداء والمخطط البياني (Null-Safe)
│   └── schedule-app.js                  # منطق صفحة الجدول التفاعلي والبدلاء
└── vendor/                              # المكتبات المحلية (gsap, Flip, apexcharts)
```

## دليل اختيار الخدمات لمدارس ShareEdu (Plug & Play)

لتضمين أي خدمة منفردة في صفحة مدرسة معينة، يُضاف أولًا الأساس المشترك:
- **الأساس الإلزامي:** `styles/tokens.css` + `styles/layout.css` + `scripts/core.js` (و`styles/components/sidebar-topbar.css` و`styles/components/drawer-toast.css` إذا كانت الصفحة تستخدم الشريط الجانبي أو الدرج).

ثم تُختار الخدمات المطلوبة فقط من الجدول التالي (كل ملف JS محمي بـ Null-Safe Guards ولا يُنتج أي أخطاء عند حذف أي خدمة أخرى من HTML):

| الخدمة في الواجهة | علامة القسم في `index.html` | ملف CSS المطلوب | ملف JS المطلوب |
| :--- | :--- | :--- | :--- |
| **شريط الترحيب والملخص** | `<!-- [SERVICE: HERO_STRIP] -->` | `styles/components/hero-strip.css` | — |
| **أدوات الإشراف المركّزة** | `<!-- [SERVICE: BENTO_TOOLS] -->` | `styles/components/bento-tools.css` | `scripts/bento-tools.js` |
| **مهام اليوم العاجلة للمشرف** | `<!-- [SERVICE: URGENT_TASKS] -->` | `styles/components/urgent-tasks.css` | `scripts/urgent-tasks.js` |
| **مركز التواصل الموحّد** | `<!-- [SERVICE: COMM_HUB] -->` | `styles/components/comm-hub.css` | `scripts/comm-hub.js` |
| **مؤشرات الأداء والبياني** | `<!-- [SERVICE: PERF_HUB] -->` | `styles/components/perf-hub.css` | `scripts/perf-hub.js` |
| **الجدول التفاعلي والبدلاء** | صفحة `schedule.html` | `styles/components/schedule-widgets.css` | `scripts/schedule-app.js` |

## التشغيل المحلي
افتح `index.html` أو `schedule.html` عبر أي خادم محلي (مثل Live Server أو `npx serve .`).
