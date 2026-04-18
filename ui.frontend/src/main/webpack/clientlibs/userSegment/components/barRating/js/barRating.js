document.addEventListener('DOMContentLoaded', function() {
  try {
    
// Input data
const ratingsData = {};
var ratingValue = document.querySelectorAll(".bar-rating .barRating .order-list li");

if (ratingValue) {
    ratingValue.forEach((val, index) => {
        const totalRating = parseInt(val.getAttribute("total-rating"), 10); // Convert to number
        if (!isNaN(totalRating)) { // Ensure it's a valid number
            ratingsData[index + 1] = totalRating;
        }
    });
}

// Function to calculate the weighted average rating and total count
function calculateRatings(data) {
    let totalRating = 0;
    let totalCount = 0;

    // Loop through the data to calculate the total rating and total count
    for (const [rating, count] of Object.entries(data)) {
        const numericRating = parseFloat(rating); // Convert key to number
        const numericCount = parseInt(count, 10); // Convert value to number
        if (!isNaN(numericRating) && !isNaN(numericCount)) { // Ensure valid numbers
            totalRating += numericRating * numericCount; // Sum of rating * count
            totalCount += numericCount; // Sum of counts
        }
    }

    // Calculate the weighted average
    const averageRating = totalRating / totalCount;

    // Return the results as an object
    return {
        averageRating: averageRating.toFixed(1), // Round to 1 decimal place
        totalCount: totalCount
    };
}

// Calculate the average rating and total count
const result = calculateRatings(ratingsData);

var avgRating = document.querySelector(".bar-rating .barRating .rating-num");
if(avgRating){
  avgRating.textContent = result["averageRating"];
}
var totalRating = document.querySelector(".bar-rating .barRating .nri-rating-count");
if(totalRating){
  totalRating.textContent = result["totalCount"].toLocaleString();
}

//Print Star Rating
var loops = "";

for (var i = 1; i <= 5; i++) {

  if (i <= result["averageRating"]) {
    loops += '<span class="icon-full-star star"></span>'
  }

  else {
    if (result["averageRating"] % 1 != 0 && parseInt(result["averageRating"]) + 1 == i) {
      loops += '<span class="half-star star"><span class="icon-half-star-left star"></span><span class="icon-half-star-right star"></span></span >'

    } else {
      loops += '<span class="icon-full-star star empty"></span>'
    }

  }
}

//appending stars
document.querySelector(".bar-rating .barRating .rating-stars-wrap").innerHTML=loops;

//applying width on bar
var barRatingValue = document.querySelectorAll(".bar-rating .barRating .order-list li");

if (barRatingValue) {
    barRatingValue.forEach((val, index) => {
        var currentValue = parseInt(val.getAttribute("total-rating"));
        var finalPercentageValue = (currentValue/result["totalCount"])*100;
        console.log(finalPercentageValue)
        val.querySelector(".progress .progress-bar").style.width=parseInt(finalPercentageValue)+"%";
    });
}
  } catch (error) { }

});

