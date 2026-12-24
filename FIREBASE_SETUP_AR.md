# تفعيل تسجيل الدخول (Firebase) — خطوة بخطوة

الموقع شغال من غير تسجيل دخول لحد ما تحطي بيانات Firebase في ملف `firebase-config.js`. المجاني (Spark plan) كفاية للأكاديمية.

## 1) إنشاء المشروع
1. افتحي https://console.firebase.google.com وسجلي بحساب Google.
2. **Add project** ← اكتبي اسم (مثلًا ibnsina-billing-lab) ← كملي (Google Analytics ممكن تقفليه).

## 2) تفعيل الإيميل والباسورد
1. من القائمة: **Build ← Authentication ← Get started**.
2. تبويب **Sign-in method** ← **Email/Password** ← Enable ← Save.
3. تبويب **Settings ← Authorized domains** ← **Add domain** ← اكتبي: `ibnsina-training.github.io`

## 3) قاعدة البيانات (لحفظ تقدم كل متدرب)
1. **Build ← Firestore Database ← Create database** ← Production mode ← اختاري أقرب منطقة.
2. تبويب **Rules** ← امسحي اللي موجود والصقي ده، وغيري الإيميل لإيميل المدرّبة (حروف صغيرة). لو فيه أكتر من واحدة افصلي بينهم بفاصلة: `['a@x.com','b@x.com']`

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isInstructor() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email in ['INSTRUCTOR@EXAMPLE.COM'];
    }
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
      allow read: if isInstructor();
    }
  }
}
```
ثم **Publish**.

## 4) بيانات الموقع
1. **Project settings** (أيقونة الترس) ← **General** ← تحت **Your apps** دوسي أيقونة الويب `</>` ← سمّي التطبيق ← Register app.
2. هيظهرلك `firebaseConfig` فيه apiKey و authDomain و projectId و appId. (دي معرّفات عامة مش أسرار.)
3. افتحي ملف `firebase-config.js` في GitHub (Edit) والصقي القيم، واكتبي إيميل المدرّبة في `INSTRUCTOR_EMAILS` بحروف صغيرة، واعملي Commit.

## 5) أول استخدام
- **المدرّبة تعمل حسابها الأول** (Create account بنفس الإيميل اللي في القواعد) وتفتح رابط التأكيد اللي وصل على الإيميل. بعدها يظهر عندها تبويب **Instructor** فيه تقدم كل المتدربين وزر تحميل CSV.
- كل متدرب يعمل حساب بإيميله وباسورد. تقدمه بيتحفظ على السحابة ويفتح من أي جهاز.

## ملاحظات
- أي حد معاه اللينك يقدر يعمل حساب. لو عايزة تمنعي التسجيل الجديد: اضبطي `ALLOW_SIGNUP = false` وضيفي المتدربين من Authentication ← Users ← Add user (أو اقفلي التسجيل من إعدادات Authentication لو متاح في مشروعك).
- الدرجات والشهادة بتتحسب في المتصفح، فمش مقاومة للتلاعب لو حد فاهم تقني. الأمان الفعلي إن النتيجة بتتسجل في حسابه ويشوفها المدرّب، وكل شهادة ليها Certificate ID تقدري تطابقيه من لوحة المدرّب.
