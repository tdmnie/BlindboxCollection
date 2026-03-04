// Show Details
document.addEventListener("DOMContentLoaded", () => {
  const popoverButtons = document.querySelectorAll('[data-bs-toggle="popover"]');
  popoverButtons.forEach((btn) => {
    new bootstrap.Popover(btn);
  });
});

// Drag and Drop
const pic = document.getElementById("draggableImage");
const dropZone = document.getElementById("dropZone");

['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
  dropZone.addEventListener(eventName, (e) => {
    e.preventDefault();      
    e.stopPropagation();     
  });
});

dropZone.addEventListener('dragover', (e) => {
  e.dataTransfer.dropEffect = 'copy';
});

let dropPic = "";
dropZone.addEventListener('drop', (e) => {
  const files = e.dataTransfer.files;
  const file = files[0];
  const reader = new FileReader();
  reader.onload = function(evt) {
    pic.src = evt.target.result; 
    dropPic = evt.target.result;
  };
  reader.readAsDataURL(file);
});

// Add to Collection 
const submitButton = document.getElementById("submitButton");
const hironoCollection = document.getElementById("hironoCollection");
const smiskiCollection = document.getElementById("smiskiCollection");
const select = document.getElementById("exampleFormControlSelect1");
const title = document.getElementById("formGroupExampleInput1");
const series = document.getElementById("formGroupExampleInput2");
const details = document.getElementById("formGroupExampleInput3");

submitButton.addEventListener("click", () => {
  const selectedValue = select.value;
  const titleValue = title.value;
  const seriesValue = series.value;
  const detailsValue = details.value;
  const newPic = dropPic;

  if (selectedValue == "Hirono"){
  hironoCollection.insertAdjacentHTML("beforeend", `<div class="col-2">
        <div class="card">
        <img src="${newPic}" class="card-img-top" alt="...">
        <div class="card-body">
            <h5 class="card-title">${titleValue}</h5>
            <p class="card-text">${seriesValue}</p>
            <button type="button" class="btn btn-lg btn-secondary" data-bs-toggle="popover" data-bs-title="Details" data-bs-content="${detailsValue}">View Details</button>
        </div>
        </div>
        </div>`);
  saveCollections();
  const newPopoverButtons = hironoCollection.querySelectorAll('[data-bs-toggle="popover"]');
    newPopoverButtons.forEach((btn) => {
      new bootstrap.Popover(btn);
  });
  }
  else{
  smiskiCollection.insertAdjacentHTML("beforeend", `<div class="col-2">
                          <div class="card">
                          <img src="${newPic}" class="card-img-top" alt="...">
                          <div class="card-body">
                              <h5 class="card-title">${titleValue}</h5>
                              <p class="card-text">${seriesValue}</p>
                              <button type="button" class="btn btn-lg btn-secondary" data-bs-toggle="popover" data-bs-title="Details" data-bs-content="${detailsValue}">View Details</button>
                          </div>
                          </div>
                      </div>`);
  saveCollections();
  const newPopoverButtons = smiskiCollection.querySelectorAll('[data-bs-toggle="popover"]');
    newPopoverButtons.forEach((btn) => {
      new bootstrap.Popover(btn);
  });
  }
});

//Karte speichern
function saveCollections() {
  localStorage.setItem("hironoHTML", hironoCollection.innerHTML);
  localStorage.setItem("smiskiHTML", smiskiCollection.innerHTML);
}

document.addEventListener("DOMContentLoaded", () => {
  const hironoHTML = localStorage.getItem("hironoHTML");
  const smiskiHTML = localStorage.getItem("smiskiHTML");

  if (hironoHTML) hironoCollection.innerHTML = hironoHTML;
  if (smiskiHTML) smiskiCollection.innerHTML = smiskiHTML;

  document
    .querySelectorAll('[data-bs-toggle="popover"]')
    .forEach(btn => new bootstrap.Popover(btn));
});


