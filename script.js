
// ค้นหาปุ่มเมนูทั้งหมด
const buttons = document.querySelectorAll(".dropbtn");

// วนลูปปุ่มทุกปุ่ม
buttons.forEach(function(button) {

    // เมื่อมีการคลิก
    button.addEventListener("click", function() {

        // ค้นหากล่องรายการของปุ่มนี้
        const menu = button.nextElementSibling;

        // สลับการเปิดและปิดเมนู
        menu.classList.toggle("show");

    });

});
