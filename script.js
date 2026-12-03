//your JS code here. If required.
const dropdown = document.getElementById("colorSelect");

function removeSelectedOption() {
  const selectedOption = dropdown.options[dropdown.selectedIndex];
  dropdown.remove(selectedOption);
  }