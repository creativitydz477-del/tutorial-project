function calculateIdealWeight() {
    // 1. جلب القيم من خانات الإدخال
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const resultDiv = document.getElementById('result');

    // 2. التأكد من أن المستخدم أدخل الطول والوزن
    if (!height || !weight || height < 100) {
        alert("يرجى إدخال الطول (سم) والوزن (كجم) بشكل صحيح.");
        return;
    }

    // --- أولاً: حساب مؤشر كتلة الجسم (BMI) لمعرفة الحالة الحالية ---
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    // --- ثانياً: حساب الوزن المثالي الدقيق (معادلة ديفاين) ---
    let idealWeight = 0;
    const heightInInches = height / 2.54; // تحويل الطول لبوصة لأن المعادلة عالمية
    const extraHeight = heightInInches - 60; // حساب الزيادة عن 5 أقدام

    if (gender === "male") {
        idealWeight = 50 + (2.3 * extraHeight);
    } else {
        idealWeight = 45.5 + (2.3 * extraHeight);
    }
    idealWeight = idealWeight.toFixed(1);

    // --- ثالثاً: تحديد الحالة واللون المناسب ---
    let status = "";
    let color = "";

    if (bmi < 18.5) {
        status = "وزنكِ منخفض (نحافة) 🍎";
        color = "#ff9800"; // برتقالي
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        status = "وزنكِ مثالي ورائع ✨";
        color = "#28a745"; // أخضر
    } else if (bmi >= 25 && bmi <= 29.9) {
        status = "لديكِ زيادة في الوزن 🏃‍♀️";
        color = "#007bff"; // أزرق (تنبيه خفيف)
    } else {
        status = "مؤشر السمنة مرتفع ⚠️";
        color = "#dc3545"; // أحمر
    }

    // --- رابعاً: عرض النتيجة بشكل احترافي ---
    resultDiv.style.display = "block";
    resultDiv.style.borderColor = color;
    resultDiv.style.backgroundColor = color + "11"; // خلفية شفافة جداً من نفس اللون

    resultDiv.innerHTML = `
        <div style="font-size: 18px; margin-bottom: 10px; color: ${color}">الحالة: <strong>${status}</strong></div>
        <div style="font-size: 16px;">مؤشر كتلة جسمك الحالي: <strong>${bmi}</strong></div>
        <hr style="border: 0; border-top: 1px solid #ddd; margin: 10px 0;">
        <div style="font-size: 18px; color: #0056b3;">الوزن المثالي المقترح لطولك: <strong>${idealWeight} كجم</strong></div>
    `;
}