// Write your JavaScript code here!
  var planets = [ 
        ['Pluto', 0.06], 
        ['Neptune', 1.148], 
        ['Uranus', 0.917], 
        ['Saturn', 1.139], 
        ['Jupiter', 2.640], 
        ['Mars', 0.3895], 
        ['Moon', 0.1655], 
        ['Earth', 1], 
        ['Venus', 0.9032], 
        ['Mercury', 0.377], 
        ['Sun', 27.9] 
    ];

    const planetTag = document.getElementById("planets");
    planets.forEach(function(planet) {

    let newPlanet = document.createElement("option");
    newPlanet.setAttribute("value",planet[0]);
    newPlanet.text = planet[0];
    planetTag.appendChild(newPlanet);
});


function calculateWeight(weight, planetName) {
  for (let i = 0; i < planets.length; i++) {
    if (planets[i][0] === planetName) {
      return weight * planets[i][1];
    }
  }
  return 0;
}

  function handleClickEvent( ) {
        let userWeight = Number(document.getElementById("user-weight").value);
          
          if (isNaN(userWeight) || userWeight <= 0) {
    document.getElementById("output").innerHTML = "Please enter a valid weight!";
    return;
  }

  let planetDropdown = document.getElementById("planets");
  let planetName = planetDropdown.options[planetDropdown.selectedIndex].text;

  let result = calculateWeight(userWeight, planetName);
  const displayText = `If you were on ${planetName}, you would weigh ${result.toFixed(2)}lbs!`;
  document.getElementById("output").innerHTML = displayText;
}

// Attach event listener to the calculate button
document.getElementById("calculate-button").onclick = handleClickEvent;
