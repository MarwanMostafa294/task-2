
var number1=Number(prompt(" قم بتقييم الانتاجيه من 0 ل 100"))
var number2=Number(prompt("قم بتقييم الالتزام  من 0 ل 100"))
var number3=Number(prompt("قم بتقييم روح التعاون مع الفريق من 0 ل 100"))

var avrege = (number1+number2+number3)/3

if (avrege >= 90) {
    result=("ممتاز جدًا 💎");
} else if (avrege >= 75 ) {
    result=("(جيد جدًا 👍");
} else if (avrege >= 60) {
    result=("مقبول 🙂");
} else if (avrege >= 50) {
    result=("ضعيف ⚠️");
} else {
    result=("راسب ❌");
}

    document.write(`
        <div class="container">
            <h1>تقييم الأداء</h1>
            <div class="value">تقييم الانتاجية: ${number1}</div>
            <div class="value">تقييم الالتزام: ${number2}</div>
            <div class="value">تقييم روح التعاون: ${number3}</div>
            <div class="value">المتوسط العام: ${avrege}</div>
            <div class="result">النتيجة النهائية: ${result}</div>
        </div>
    `);