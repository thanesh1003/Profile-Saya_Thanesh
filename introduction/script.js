// Your personal information — edit this!
const myInfo = {
  name: "Thanesh A/L Thannimalai",
  age: 21,
  studying: "Diploma Information Technology",
  where: "Ipoh,Perak",
};

// Get elements
const showBtn = document.getElementById("show-btn");
const infoBox = document.getElementById("info-box");

// Add click event to button
showBtn.addEventListener("click", function () {
  // Fill in the info
  document.getElementById("name").textContent = myInfo.name;
  document.getElementById("age").textContent = myInfo.age + " years old";
  document.getElementById("study").textContent = myInfo.studying;
  document.getElementById("where").textContent = myInfo.where;

  // Show the info box
  infoBox.style.display = "block";

  // Change button text after click
  showBtn.textContent = "✅ Information Shown!";
  showBtn.disabled = true;
});
