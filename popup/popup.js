// Sample products for demo
const productsList = [
  "iphone 14", 
  "samsung galaxy", 
  "macbook pro", 
  "mi laptop", 
  "sony headphones"
];

document.getElementById("compareBtn").addEventListener("click", function () {

  const product = document.getElementById("productName").value.trim().toLowerCase();

  const errorMsg = document.getElementById("errorMsg");
  const resultDiv = document.getElementById("result");
  const loadingDiv = document.getElementById("loading");

  // Hide previous messages/results
  errorMsg.style.display = "none";
  resultDiv.style.display = "none";

  // Check if product exists in sample list
  if (!productsList.includes(product)) {
    errorMsg.style.display = "block";  // show error message
    return;  // stop execution
  }

  // Show loading animation
  loadingDiv.style.display = "block";

  // Simulate fetching prices with 1-second delay
  setTimeout(() => {
    loadingDiv.style.display = "none";  // hide loading

    // Generate dummy prices
    const amazonPrice = 50000 + Math.floor(Math.random() * 5000);
    const flipkartPrice = 48000 + Math.floor(Math.random() * 5000);

    // Display prices
    const amazonSpan = document.getElementById("amazonPrice");
    const flipkartSpan = document.getElementById("flipkartPrice");
    amazonSpan.innerText = "₹" + amazonPrice;
    flipkartSpan.innerText = "₹" + flipkartPrice;

    // Show result div
    resultDiv.style.display = "block";

    // Highlight cheaper card
    const amazonCard = document.getElementById("amazonCard");
    const flipkartCard = document.getElementById("flipkartCard");

    amazonCard.style.backgroundColor = "#f9f9f9";
    flipkartCard.style.backgroundColor = "#f9f9f9";

    if (amazonPrice < flipkartPrice) {
      amazonCard.style.backgroundColor = "#d4edda"; // greenish
      flipkartCard.style.backgroundColor = "#f8d7da"; // reddish
    } else if (flipkartPrice < amazonPrice) {
      flipkartCard.style.backgroundColor = "#d4edda"; // greenish
      amazonCard.style.backgroundColor = "#f8d7da"; // reddish
    } else {
      amazonCard.style.backgroundColor = "#d1ecf1"; // blueish for equal
      flipkartCard.style.backgroundColor = "#d1ecf1";
    }

    // Add “Go to site” buttons
    document.querySelectorAll(".buyBtn").forEach((btn, index) => {
      btn.onclick = function() {
        if (index === 0) {
          window.open("https://www.amazon.in", "_blank");
        } else {
          window.open("https://www.flipkart.com", "_blank");
        }
      };
    });

  }, 1000); // 1-second delay

});
