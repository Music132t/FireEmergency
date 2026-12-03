
// GET ALL FLOOR BUTTONS
const floorButtons = document.querySelectorAll(".floor-btn");

// GET MAP ELEMENTS
const mapDisplay = document.getElementById("mapDisplay");
const floorTitle = document.getElementById("floorTitle");


// FLOOR MAP INFORMATION
const floorMaps = {

    bawah: {
        title: "ARAS BAWAH",
        image: "aras bawah.png",
        alt: "Pelan Laluan Kecemasan Aras Bawah"
    },

    aras1: {
        title: "ARAS 1",
        image: "aras1.png",
        alt: "Pelan Laluan Kecemasan Aras 1"
    },

    aras2: {
        title: "ARAS 2",
        image: "aras2.png",
        alt: "Pelan Laluan Kecemasan Aras 2"
    }

};


// CHANGE FLOOR FUNCTION
function changeFloor(floor) {

    const selectedFloor = floorMaps[floor];

    // CHECK FLOOR
    if (!selectedFloor) {
        return;
    }


    // UPDATE ACTIVE BUTTON
    floorButtons.forEach(button => {

        button.classList.remove("active");

        if (button.dataset.floor === floor) {

            button.classList.add("active");

        }

    });


    // UPDATE FLOOR TITLE
    floorTitle.textContent = selectedFloor.title;


    // CREATE NEW IMAGE
    const newImage = new Image();

    newImage.className = "evacuation-map";
    newImage.alt = selectedFloor.alt;


    // WHEN IMAGE LOADS SUCCESSFULLY
    newImage.onload = function() {

        mapDisplay.innerHTML = "";

        mapDisplay.appendChild(newImage);

    };


    // WHEN IMAGE CANNOT BE FOUND
    newImage.onerror = function() {

        mapDisplay.innerHTML = `

            <div class="map-placeholder">

                <div class="map-icon">🗺️</div>

                <h3>${selectedFloor.title}</h3>

                <p>
                    Official evacuation map will be displayed here.
                </p>

                <span>MAP NOT UPLOADED YET</span>

            </div>

        `;

    };


    // LOAD SELECTED FLOOR IMAGE
    newImage.src = selectedFloor.image;

}


// ADD CLICK EVENT TO BUTTONS
floorButtons.forEach(button => {

    button.addEventListener("click", function() {

        const selectedFloor = this.dataset.floor;

        changeFloor(selectedFloor);

    });

});


// DEFAULT FLOOR WHEN PAGE LOADS
changeFloor("bawah");

