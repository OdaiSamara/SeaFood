function toggleDetails(id) {
  $("#details" + id).toggle();
}

function showForm() {
  $("#form").show();
  $("html, body").animate(
    {
      scrollTop: $("#form").offset().top,
    },
    500,
  );
}

function submitOrder() {
  let name = $("#name").val();
  let national = $("#national").val();
  let birth = $("#birth").val();
  let phone = $("#phone").val();
  let email = $("#email").val();

  let arabic = /^[\u0600-\u06FF\s]+$/;
  if (!arabic.test(name)) {
    alert("الاسم يجب أن يكون بالعربية");
    return;
  }

  if (national.length !== 11) {
    alert("الرقم الوطني غير صحيح");
    return;
  }

  let phoneRegex = /^09[^0127]/;
  if (phone && !phoneRegex.test(phone)) {
    alert("رقم الهاتف غير صحيح");
    return;
  }

  let total = 0;
  let info = "";
  $(".meal").each(function (index) {
    if ($(this).is(":checked")) {
      total += parseInt($(".price").eq(index).text());
      info += $(".ml").eq(index).text() + "<br>";
    }
  });

  let finalTotal = total * 0.95;

  // عرض الرسالة
  $("#orderDetails").html(
    info + "<br><strong>المجموع بعد الضريبة: " + finalTotal + " ل.س</strong>",
  );

  $("#successMsg").fadeIn();

  //  إخفاء النموذج
  $("#form").fadeOut();
  $("#keep").fadeOut();
}

function newOrder() {
  $("#successMsg").fadeOut();
  $("#form").fadeIn();

  $("html, body").animate(
    {
      scrollTop: $("#form").offset().top,
    },
    500,
  );
}
