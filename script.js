function generate() {
  let num = document.getElementById("num").value;
  let limit = document.getElementById("limit").value;
  let result = document.getElementById("result");

  result.innerHTML = "";

  let i = 1;

  while (i <= limit) {
    result.innerHTML += `
      <div class="item">
        ${num} × ${i} = ${num * i}
      </div>
    `;
    i++;
  }
}

function clearTable() {
  document.getElementById("result").innerHTML = "";
}
