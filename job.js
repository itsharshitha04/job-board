// Get elements
const searchBtn = document.querySelector(".search-box button");
const searchInputs = document.querySelectorAll(".search-box input");
const jobCards = document.querySelectorAll(".job-card");

// Search filter
searchBtn.addEventListener("click", () => {
  const keyword = searchInputs[0].value.toLowerCase();
  const location = searchInputs[1].value.toLowerCase();

  jobCards.forEach((card) => {
    const title = card.querySelector("h3").innerText.toLowerCase();
    const company = card.querySelector("p:nth-child(2)").innerText.toLowerCase();
    const place = card.querySelector("p:nth-child(3)").innerText.toLowerCase();

    if (
      (keyword === "" || title.includes(keyword) || company.includes(keyword)) &&
      (location === "" || place.includes(location))
    ) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
