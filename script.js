const URLS = [
  
  
  {
    name: "Break Even Analysis",
    url: "break/index.html",
  },
  {
    name: "Law of Demand",
    url: "demand/index.html",
  },
  {
    name: "Law of Supply",
    url: "supply/index.html",
  }
];

function displayExperiment(element) {
  console.log(element.textContent.trim());
  URLS.map((ele) => {
    if (ele.name == element.textContent.trim()) {
      document.getElementById("frame").src = ele.url;
    }
  });
}
