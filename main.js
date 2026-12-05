(function () {

  var students = [
  {
    name: "شيماء فتحي فتحي الطنطاوي",
    id: "2301351",
    avg: 45
  }
];

  var form = document.getElementById("studentForm");
  var nameInput = document.getElementById("studentName");
  var idInput = document.getElementById("studentId");
  var avgInput = document.getElementById("studentAvg");
  var errorBox = document.getElementById("errorBox");
  var allBody = document.getElementById("allBody");
  var failBody = document.getElementById("failBody");

  function fmt(n) {
    return String(Math.round(n * 100) / 100);
  }

  function addRow(body, values) {
    var tr = document.createElement("tr");

    values.forEach(function (v) {
      var td = document.createElement("td");
      td.textContent = v;
      tr.appendChild(td);
    });

    body.appendChild(tr);
  }

  function render() {

    allBody.innerHTML = "";
    failBody.innerHTML = "";

    if (students.length === 0) {
      addRow(allBody, ["لا يوجد طلاب حاليًا", "-", "-"]);
      addRow(failBody, ["لا يوجد طلاب متعثرون", "-", "-", "-"]);
      return;
    }

    students.forEach(function (s) {
      addRow(allBody, [
        s.name,
        s.id,
        fmt(s.avg)
      ]);
    });

    var failing = students.filter(function (s) {
      return s.avg >= 40 && s.avg <= 49;
    });

    if (failing.length === 0) {
      addRow(failBody, [
        "لا يوجد طلاب متعثرون",
        "-",
        "-",
        "-"
      ]);
      return;
    }

    failing.forEach(function (s) {
      addRow(failBody, [
        s.name,
        s.id,
        fmt(s.avg),
        fmt(Math.min(s.avg + 5, 50))
      ]);
    });
  }

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    var name = nameInput.value.trim();
    var id = idInput.value.trim();
    var raw = avgInput.value.trim();
    var avg = Number(raw);

    errorBox.textContent = "";

    if (name === "") {
      errorBox.textContent = "ادخل اسم الطالب";
      return;
    }

    if (id === "") {
      errorBox.textContent = "ادخل رقم الطالب";
      return;
    }

    if (raw === "" || isNaN(avg) || avg < 0 || avg > 100) {
      errorBox.textContent = "ادخل متوسط صحيح من 0 إلى 100";
      return;
    }

    if (students.some(function (s) {
      return s.id === id;
    })) {
      errorBox.textContent = "رقم الطالب موجود بالفعل";
      return;
    }

    students.push({
      name: name,
      id: id,
      avg: avg
    });

    nameInput.value = "";
    idInput.value = "";
    avgInput.value = "";

    idInput.focus();

    render();

  });

  render();

})();