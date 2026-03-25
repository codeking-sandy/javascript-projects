const form = document.querySelector("form");
const allTask = document.querySelector("#allTask");
const input = document.querySelector("input");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text == "") return;
  const parent = document.createElement("div");
  parent.style.marginTop = "20px";
  const task = document.createElement("span");
  task.textContent = text;
  //   delete button
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "DELETE";
  deleteButton.style.width = "80px";
  deleteButton.style.marginRight = "10px";
  //   done button
  const donebtn = document.createElement("button");
  donebtn.textContent = "Done";
  donebtn.style.width = "60px";
  donebtn.style.marginRight = "10px";

  parent.append(task, donebtn, deleteButton);
  allTask.append(parent);
  deleteButton.addEventListener("click", () => {
    parent.remove();
  });
  donebtn.addEventListener("click", () => {
    task.style.textDecoration = "line-through";
    task.style.color = "grey";
  });
  form.reset();
});
