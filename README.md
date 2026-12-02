# AI Agent Tools Library

مكتبة ويب عربية قابلة للتثبيت على الهاتف، لتصفح كتالوج أدوات ووكلاء الذكاء الاصطناعي والبحث فيه وحفظ نسخة احتياطية على Google Drive.

## ما نُفّذ
- واجهة عربية RTL متجاوبة للهواتف والحواسيب.
- بحث بالاسم والوصف والتصنيف والمصدر والوسوم، مع تصفية حسب الأقسام التسعة.
- عرض تدريجي للنتائج ونافذة تفاصيل لكل سجل.
- حفظ ملفات JSON الأصلية منفصلة دون تغيير بنية المصدر.
- سجل مصدر يثبت المستودع الأصلي وCommit الاستيراد.
- GitHub Actions workflow للنشر إلى GitHub Pages.
- نسخ احتياطي واستعادة اختياريان عبر Google Drive OAuth بنطاق `drive.file`.

## بيانات الكتالوج المستوردة
| القسم | العدد |
|---|---:|
| Skills | 113 |
| MCP Servers | 236 |
| Agent Loops | 103 |
| Subagents | 32 |
| Hooks | 27 |
| Plugins | 63 |
| Prompts | 85 |
| Tools | 102 |
| Mods | 1 |
| **الإجمالي** | **762** |

استُوردت ملفات `catalog.json` من المستودع الأصلي عند Commit:
`286d6120e540405d0c71b233453b7cd91319ea8c`.
الملفات موجودة في `data/`، وسجل التتبع في `data/source-manifest.json`.

## النشر
المشروع ثابت (HTML/CSS/JavaScript) ولا يحتاج خادم تطبيقات أو Termux.
1. افتح إعدادات المستودع في GitHub ثم **Pages**.
2. اختر **GitHub Actions** كمصدر للنشر.
3. بعد نجاح سير العمل، العنوان المتوقع: `https://p-03s.github.io/ai-agent-library/`.

## إعداد Google Drive
لا تضع Client Secret في ملفات الموقع؛ يستخدم التطبيق OAuth Client ID من نوع Web application فقط.
1. أضف عنوان الموقع المنشور إلى **Authorized JavaScript origins** في Google Cloud.
2. احتفظ بنطاق OAuth `https://www.googleapis.com/auth/drive.file`.
3. أدخل OAuth Client ID في لوحة Google Drive بالموقع واضغط «ربط الحساب».
4. استخدم «نسخ احتياطي» أو «استعادة» لإدارة الملف `ai-agent-library-backup.json`.

نطاق `drive.file` لا يمنح وصولًا عامًا لكل ملفات Drive؛ يقتصر على الملفات التي ينشئها التطبيق أو يختارها المستخدم له. رمز الوصول يبقى في ذاكرة الصفحة ولا يُحفظ في المستودع.

## حدود التحقق
- تم التحقق من صلاحية JSON وعدد السجلات في الأقسام التسعة بعد رفعها.
- الأعداد تخص Commit المصدر المثبت أعلاه وقد تتغير لاحقًا.
- إدراج مشروع في الكتالوج ليس تدقيقًا أمنيًا ولا ضمانًا لتوافقه مع Android.
- OAuth وGoogle Drive لم يُختبرا بعد؛ يلزم نشر HTTPS وإدخال Client ID.
- راجع أوامر التثبيت والصلاحيات والتوافق من وثائق كل مشروع قبل استخدامه.

## المصدر
- [الموقع الأصلي](https://awesome-ai-agent-tools.vercel.app/)
- [المستودع الأصلي](https://github.com/michielhdoteth/awesome-ai-agent-tools)
