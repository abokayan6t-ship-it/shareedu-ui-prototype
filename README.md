# UI Prototype

واجهة نموذجية (Prototype) باللغة العربية (`RTL`)، مبنية بمعمارية معيارية (**Modular Component Architecture**) تفصل كل مكون في ملفات CSS وJS مستقلة.

## هيكل المشروع

```text
├── index.html                           # الصفحة الرئيسية
├── schedule.html                        # صفحة الجدول التفاعلي والطباعة
├── styles/
│   ├── tokens.css                       # الألوان والخطوط والحركات الأساسية
│   ├── layout.css                       # هيكل الصفحة العام
│   └── components/                      # تنسيقات المكونات المستقلة
├── scripts/                             # ملفات JavaScript المعيارية
└── vendor/                              # المكتبات المحلية (gsap, Flip, apexcharts)
```

## التشغيل المحلي
افتح `index.html` أو `schedule.html` عبر أي خادم محلي (مثل Live Server أو `npx serve .`).
