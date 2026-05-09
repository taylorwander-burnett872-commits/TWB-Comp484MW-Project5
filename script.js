const btn = document.querySelector('#start-btn');
const question = document.querySelector('#location-name');
const question1 = document.querySelector('#question1');
const question2 = document.querySelector('#question2');
const question3 = document.querySelector('#question3');
const question4 = document.querySelector('#question4');
const question5 = document.querySelector('#question5');
const score = document.querySelector('#score');

let map;
let rectangles = [];

var currentIndex = 0;
var addedListeners = false;
var incorrectCount = 0;
var correctCount = 0;

// Array of location objects with their respective bounds
const locations = [
  {
    name: "The Bookstore",
    bounds: {
      north: 34.23784806459704,
      south: 34.23683692113893,
      east: -118.52745217310603,
      west: -118.52912587144652
    }
  },
  {
    name: "The Oviatt Library",
    bounds: {
      north: 34.240961650888444,
      south: 34.2391859717826, 
      east: -118.52862546621748,
      west: -118.53003448709131
    }
  },
  {
    name: "The Physical Plant",
    bounds: {
      north: 34.24458378888566,
      south: 34.24278329693513,
      east: -118.52972687744261,
      west: -118.53055797683737
    }
  },
  {
    name: "Jacaranda Hall",
    bounds: {
      north: 34.242681024580754,
      south: 34.240977132308835,
      east: -118.52746946195826,
      west: -118.5295498766835
    }
  },
  {
    name: "The Soraya",
    bounds: {
      north: 34.23675167385133,
      south: 34.235631790673764, 
      east: -118.5274517310646,
      west: -118.52917175952912
    }
  }

];

// Initializes the map centered on CSUN with controls disabled and labels hidden
function initMap() {
  // CSUN coordinates
  const csun = { lat: 34.2400, lng: -118.5300 };

  map = new google.maps.Map(document.getElementById("map"), {
    center: csun,
    zoom: 16,

    // Disable controls
    disableDefaultUI: true,
    draggable: false,
    zoomControl: false,
    scrollwheel: false,
    disableDoubleClickZoom: true,
    clickableIcons: false,
   
    styles: [
    {
    featureType: "all",
    elementType: "labels",
    stylers: [{ visibility: "off" }]
    }
]
  });
}

//Function to start quiz
function startQuiz() {
    // Check if map is initialized before adding event listener
    if (!map) {
        alert("Map is not initialized yet. Please wait.");
        return;
    }

    //Adds event listener only if one doesnt already exist
    if (!addedListeners) {
        map.addListener("dblclick", function(event) {
            const clickedLat = event.latLng.lat();
            const clickedLng = event.latLng.lng();

            checkAnswer(clickedLat, clickedLng);
        });
        addedListeners = true;
    }
}

// Event listener for the start/restart button
btn.addEventListener('click', function() {
    restartQuiz();
    btn.innerHTML = "Restart Quiz";
    question.innerHTML = locations[currentIndex].name + "?";
    startQuiz();
});

//compares user click against bounds of passed location and returns true if click is within bounds, false otherwise
function isInsideBounds(lat, lng, bounds) {
  return (
    lat <= bounds.north &&
    lat >= bounds.south &&
    lng <= bounds.east &&
    lng >= bounds.west
  );
}

// Uses current index to check which question we're on and return it
function checkQuestion(index) {
    if (index + 1 == 1) {
        return question1;
    } else if (index + 1 == 2) { 
        return question2;
    } else if (index + 1 == 3) { 
        return question3;
    } else if (index + 1 == 4) { 
        return question4;
    } else if (index + 1 == 5) { 
        return question5;
    }
}

//Checks if user click is within bounds of current location; also checks is quiz is over and updates question
function checkAnswer(lat, lng) {
  const currentLocation = locations[currentIndex];

  if (isInsideBounds(lat, lng, currentLocation.bounds)) {
    checkQuestion(currentIndex).innerHTML = "Correct!";
    checkQuestion(currentIndex).style.color = "green";
    drawRectangle(currentLocation.bounds, "green");
    correctCount++;
  } else {
    checkQuestion(currentIndex).innerHTML = "Incorrect!";
    checkQuestion(currentIndex).style.color = "red";
    drawRectangle(currentLocation.bounds, "red");
    incorrectCount++;
  }

  //checks if quiz is over and updates question
  currentIndex++;
    if (currentIndex < locations.length) {
        question.innerHTML = locations[currentIndex].name + "?";
    } else {
        question.innerHTML = "Quiz Completed!";
        btn.innerHTML = "Restart Quiz";
        currentIndex = 0;
        score.innerHTML = "You got " + correctCount + " correct and " + incorrectCount + " incorrect.";
    }
}

// Function to draw a rectangle on the map
function drawRectangle(bounds, color) {
  const rectangle = new google.maps.Rectangle({
    strokeColor: color,
    strokeOpacity: 0.8,
    strokeWeight: 2,
    fillColor: color,
    fillOpacity: 0.35,
    map: map,
    bounds: {
      north: bounds.north,
      south: bounds.south,
      east: bounds.east,
      west: bounds.west
    }
  });

  rectangles.push(rectangle);
}

// Function to clear rectangles and reset quiz state
function restartQuiz() {
    rectangles.forEach(function(rectangle) {
        rectangle.setMap(null);
    });
    rectangles = [];
    score.innerHTML = "";
    incorrectCount = 0;
    correctCount = 0;
    currentIndex = 0;
    question1.innerHTML = "";
    question1.style.color = "black";
    question2.innerHTML = "";
    question2.style.color = "black";
    question3.innerHTML = "";
    question3.style.color = "black";
    question4.innerHTML = "";
    question4.style.color = "black";
    question5.innerHTML = "";
    question5.style.color = "black";
    

}