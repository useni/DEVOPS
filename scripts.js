document.getElementById("genBtn").addEventListener("click", function (e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    className: document.getElementById("class").value,
    tuition: Number(document.getElementById("tuition").value),
    exam: Number(document.getElementById("exam").value),
    other: Number(document.getElementById("other").value),
    paid: Number(document.getElementById("paid").value)
  };

  data.total = data.tuition + data.exam + data.other;
  data.due = data.total - data.paid;

  localStorage.setItem("billData", JSON.stringify(data));
  window.location.href = "./bill.html";
});
