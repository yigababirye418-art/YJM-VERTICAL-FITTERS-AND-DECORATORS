

// Mobile navigation: open and close the menu when the visitor taps the menu button.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");
    const isOpen = navigation.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

// Feature 1: service information selector on the Services page.
const serviceButtons = document.querySelectorAll(".service-choice");
const serviceTitle = document.getElementById("service-title");
const serviceDescription = document.getElementById("service-description");



function showService(serviceKey) {
  const selectedService = serviceInformation[serviceKey];

const serviceData = {
    windows: {
        title: "Aluminium Windows",
        image: "images/aluminium-windows.jpg",
        description: "Durable, stylish and energy-efficient aluminium windows designed to enhance the look and comfort of your space."
    },

    doors: {
        title: "Aluminium Doors",
        image: "images/aluminium-doors.jpg",
        description: "Elegant, secure and modern aluminium doors designed for residential homes, offices and commercial buildings."
    },

    partitions: {
        title: "Aluminium Partitions",
        image: "images/partitions.jpg",
        description: "Professional aluminium and glass partition solutions designed to create beautiful, functional and modern interior spaces."
    }
};

const buttons = document.querySelectorAll(".service-choice");
const displayImage = document.getElementById("service-image");
const displayTitle = document.getElementById("service-title");
const displayText = document.getElementById("service-text");

buttons.forEach(button => {

    button.addEventListener("click", function() {

        const selected = this.dataset.service;
        const service = serviceData[selected];

        if (!service) return;

        buttons.forEach(btn =>
            btn.classList.remove("selected")
        );

        this.classList.add("selected");

        displayImage.style.opacity = "0";

        const newImage = new Image();

        newImage.onload = function() {
            displayImage.src = service.image;
            displayImage.alt = service.title;
            displayImage.style.opacity = "1";
        };

        newImage.onerror = function() {
            displayImage.style.opacity = "1";
            console.error("Image not found:", service.image);
        };

        newImage.src = service.image;

        displayTitle.textContent = service.title;
        displayText.textContent = service.description;

    });

});


  if (selectedService) {
    serviceTitle.textContent = selectedService.title;
    serviceDescription.textContent = selectedService.description;
  } else {
    serviceTitle.textContent = "Service information";
    serviceDescription.textContent = "Please contact YJM to ask about this service.";
  }
}



// Feature 2: enquiry planner. It creates a useful summary for the customer.
const plannerButton = document.getElementById("make-summary");
const projectType = document.getElementById("project-type");
const projectSize = document.getElementById("project-size");
const plannerResult = document.getElementById("planner-result");
const summaryField = document.getElementById("summary-field");
const customerMessage = document.getElementById("customer-message");

function prepareEnquiry() {
  const chosenService = projectType.value;
  const projectDescription = projectSize.value.trim();
  let enquirySummary = "";

  if (chosenService === "" || projectDescription === "") {
    enquirySummary = "Please choose a service and describe your project before preparing the enquiry.";
    plannerResult.textContent = enquirySummary;
    summaryField.value = "";
  } else {
    enquirySummary = "Service: " + chosenService + ". Project details: " + projectDescription;
    plannerResult.textContent = "Your enquiry is ready: " + enquirySummary;
    summaryField.value = enquirySummary;
    customerMessage.value = enquirySummary;
  }
}

if (plannerButton) {
  plannerButton.addEventListener("click", prepareEnquiry);
}
