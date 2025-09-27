let btn = document.querySelector("button");
let inp = document.querySelector("input");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {
  if (inp.value.trim() === "") {
    return;
  }

  let item = document.createElement("li");
  item.innerText = inp.value + " ";

  let delBtn = document.createElement("button");
  delBtn.innerText = "delete";
  delBtn.classList.add("delete");
  delBtn.classList.add("material-symbols-outlined");

  item.append(delBtn);
  ul.appendChild(item);
  inp.value = "";
  console.log("task added");
});

ul.addEventListener("click", function (event) {
  if (event.target.nodeName == "BUTTON") {
    event.target.parentElement.remove();
    console.log("task deleted");
  }
});

//gemini
ul.addEventListener("click", function (event) {
  if (event.target.nodeName == "BUTTON") {
    event.target.parentElement.remove();
    console.log("task deleted");
  } else if (event.target.nodeName == "LI") {
    event.target.classList.toggle("completed");
  }
});

inp.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    btn.click();
  }
});
