// Student Number: 221025155

window.onload = function () {

    //predefined array
    const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota", "Aston", "Porsche"];

    const cars = [
        {
            name: "Beetle",
            type: "Classic",
            make: "VW",
            img: "images/beetle.jpg"
        },
        {
            name: "M3",
            type: "Sport",
            make: "BMW",
            img: "images/E30.jpg"
        },
        {
            name: "SL",
            type: "Luxury",
            make: "Benz",
            img: "images/SL.jpg"
        },
        {
            name: "Mustang",
            type: "Muscle",
            make: "Ford",
            img: "images/mustang.jpg"
        },
        {
            name: "Quattro",
            type: "Coupe",
            make: "Audi",
            img: "images/quattro.jpg"
        },
        {
            name: "Corolla",
            type: "Sedan",
            make: "Toyota",
            img: "images/corolla.jpg"
        },
    

        //MY CARS
        {
            name: "Vantage",
            type: "Cabriolet",
            make: "Aston",
            img: "images/vantage.jpg"
        },
        {
            name: "911",
            type: "Sports Coupe",
            make: "Porsche",
            img: "images/911.jpg"
        }
    ];

    const makeList = document.getElementById("make-list");
    const carName = document.getElementById("car-name");
    const carType = document.getElementById("car-type");
    const carImg = document.getElementById("car-img");
    const guessBtn = document.getElementById("guess-btn");

    const correctDisplay = document.getElementById("correct");
    const totalDisplay = document.getElementById("total");

    let correctCount = 0;
    let totalCount = 0;

    let currentCar = null;


    //populating dropdown/make-list
    makes.forEach((make, index) => {
        let option = document.createElement("option");
        option.value = make;
        option.textContent = make;
        makeList.appendChild(option);
    });

    //load random car
    function loadRandomCar() {
        const randomIndex = Math.floor(Math.random() * cars.length);
        currentCar = cars[randomIndex];

        carName.textContent = currentCar.name;
        carType.textContent = currentCar.type;
        carImg.src = currentCar.img;

        // show image
        carImg.classList.remove("hidden");

        // enable button
        guessBtn.classList.remove("disabled");
        guessBtn.disabled = false;
    }

    //handling guesses
    guessBtn.addEventListener("click", function () {

        // disable button
        guessBtn.classList.add("disabled");
        guessBtn.disabled = true;

        const selectedMake = makeList.value;

        console.log('select make: ' + selectedMake)
        console.log('current car make: ' + currentCar.make)
        // check guess
        if (selectedMake === currentCar.make) {
            correctCount++;
            correctDisplay.textContent = correctCount;
        }

        // increment total
        totalCount++;
        totalDisplay.textContent = totalCount;

        // load next car
        setTimeout(loadRandomCar, 500);
    });

    //initial load
    loadRandomCar();
};