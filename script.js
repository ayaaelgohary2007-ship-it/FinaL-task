// دالة رسالة الترحيب
function sayHello() {
    alert("أهلاً بكِ في صفحة البحث عن الذكاء الاصطناعي وChatGPT");
}

// دالة التحقق من الدرجة
function checkGrade() {
    let degree = Number(document.getElementById("score").value);
    if (degree >= 50) {
        document.getElementById("result").innerText = "النتيجة: مقبول / ناجح";
    } else {
        document.getElementById("result").innerText = "النتيجة: يحتاج مراجعة";
    }
}