// ============================
// PRASANNA HOSPITAL JAVASCRIPT
// ============================


// Page loading message
document.addEventListener("DOMContentLoaded", function () {

    console.log("Prasanna Hospital Management loaded successfully.");

});


// ============================
// FORM VALIDATION
// ============================

function validateForm(form) {

    const inputs = form.querySelectorAll(
        "input[required], select[required], textarea[required]"
    );

    let valid = true;

    inputs.forEach(function (input) {

        if (input.value.trim() === "") {

            input.style.border = "2px solid #e63946";

            valid = false;

        } else {

            input.style.border = "";

        }

    });

    if (!valid) {

        alert("Please fill in all required fields.");

        return false;
    }

    return true;
}


// ============================
// APPOINTMENT FORM
// ============================

function bookAppointment(event) {

    event.preventDefault();

    const form = document.getElementById("appointmentForm");

    if (!validateForm(form)) {
        return;
    }

    const patientName =
        document.getElementById("patientName").value;

    alert(
        "Appointment request submitted successfully!\n\n" +
        "Patient: " + patientName +
        "\n\nOur hospital team will contact you soon."
    );

    form.reset();
}


// ============================
// PATIENT REGISTRATION
// ============================

function registerPatient(event) {

    event.preventDefault();

    const form = document.getElementById("registerForm");

    if (!validateForm(form)) {
        return;
    }

    const name =
        document.getElementById("registerName").value;

    alert(
        "Patient registration successful!\n\n" +
        "Welcome, " + name + "!"
    );

    form.reset();
}


// ============================
// CONTACT FORM
// ============================

function sendMessage(event) {

    event.preventDefault();

    const form = document.getElementById("contactForm");

    if (!validateForm(form)) {
        return;
    }

    alert(
        "Thank you for contacting Prasanna Hospital.\n\n" +
        "Your message has been received."
    );

    form.reset();
}
// ======================================
// Prasanna Hospital Management
// Video Page JavaScript
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const videos = document.querySelectorAll("video");

    // Video controls
    videos.forEach(function (video) {

        // When video starts
        video.addEventListener("play", function () {

            console.log("Video started playing");

            // Pause other videos
            videos.forEach(function (otherVideo) {

                if (otherVideo !== video) {
                    otherVideo.pause();
                }

            });

        });

        // When video is paused
        video.addEventListener("pause", function () {
            console.log("Video paused");
        });

        // When video finishes
        video.addEventListener("ended", function () {
            console.log("Video completed");
        });

    });


    // ======================================
    // Video Card Animation
    // ======================================

    const videoCards =
        document.querySelectorAll(".video-card");

    videoCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.style.transform = "translateY(-5px)";
            card.style.transition = "0.3s";

        });

        card.addEventListener("mouseleave", function () {

            card.style.transform = "translateY(0)";

        });

    });


    // ======================================
    // Back To Top Button
    // ======================================

    const topButton =
        document.getElementById("topButton");

    if (topButton) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {

                topButton.style.display = "block";

            } else {

                topButton.style.display = "none";

            }

        });

        topButton.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // ======================================
    // Current Year
    // ======================================

    const yearElement =
        document.getElementById("year");

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }

});
const doctors = [

    {
        id: 1,
        name: "Dr. Gnana Prasanna",
        department: "Cardiology",
        state: "Andhra Pradesh",
        district: "Kurnool",
        days: "Monday - Saturday",
        morning: "10:00 AM - 1:00 PM",
        evening: "4:00 PM - 7:00 PM",
        fee: 500
    },

    {
        id: 2,
        name: "Dr. Priya Sharma",
        department: "General Medicine",
        state: "Andhra Pradesh",
        district: "Kurnool",
        days: "Monday - Saturday",
        morning: "9:00 AM - 12:00 PM",
        evening: "4:00 PM - 6:00 PM",
        fee: 300
    },

    {
        id: 3,
        name: "Dr. Rahul Kumar",
        department: "Pediatrics",
        state: "Andhra Pradesh",
        district: "Anantapur",
        days: "Monday - Friday",
        morning: "10:00 AM - 1:00 PM",
        evening: "5:00 PM - 7:00 PM",
        fee: 400
    },

    {
        id: 4,
        name: "Dr. Sneha Reddy",
        department: "Dermatology",
        state: "Andhra Pradesh",
        district: "Vijayawada",
        days: "Monday - Saturday",
        morning: "10:00 AM - 1:00 PM",
        evening: "4:00 PM - 6:00 PM",
        fee: 450
    },

    {
        id: 5,
        name: "Dr. Arun Kumar",
        department: "Orthopedics",
        state: "Andhra Pradesh",
        district: "Tirupati",
        days: "Monday - Saturday",
        morning: "9:00 AM - 12:00 PM",
        evening: "4:00 PM - 7:00 PM",
        fee: 500
    },

    {
        id: 6,
        name: "Dr. Ananya Rao",
        department: "Cardiology",
        state: "Telangana",
        district: "Hyderabad",
        days: "Monday - Friday",
        morning: "9:00 AM - 12:00 PM",
        evening: "4:00 PM - 7:00 PM",
        fee: 600
    }

];


const state =
document.getElementById("state");

const district =
document.getElementById("district");

const department =
document.getElementById("department");

const doctorList =
document.getElementById("doctorList");


function searchDoctors() {

    const selectedState =
        state.value;

    const selectedDistrict =
        district.value;

    const selectedDepartment =
        department.value;


    if (
        selectedState === "" ||
        selectedDistrict === ""
    ) {

        doctorList.innerHTML = `

            <div class="empty-message">

                Please select both
                state and district.

            </div>

        `;

        return;

    }


    const results =
        doctors.filter(function(doctor) {

            const stateMatch =
                doctor.state === selectedState;

            const districtMatch =
                doctor.district === selectedDistrict;

            const departmentMatch =
                selectedDepartment === "" ||
                doctor.department ===
                selectedDepartment;

            return (
                stateMatch &&
                districtMatch &&
                departmentMatch
            );

        });


    doctorList.innerHTML = "";


    if (results.length === 0) {

        doctorList.innerHTML = `

            <div class="empty-message">

                No doctors found for
                your selected location.

            </div>

        `;

        return;

    }


    results.forEach(function(doctor) {

        const card =
        document.createElement("div");

        card.className =
        "doctor-card";


        card.innerHTML = `

            <div class="doctor-icon">
                👨‍⚕️
            </div>

            <h3>
                ${doctor.name}
            </h3>

            <p class="department">
                ${doctor.department}
            </p>

            <p>
                📍 ${doctor.district},
                ${doctor.state}
            </p>

            <div class="schedule">

                <strong>
                    Consultation Days
                </strong>

                <br>

                ${doctor.days}

                <br><br>

                <strong>
                    Morning
                </strong>

                <br>

                ${doctor.morning}

                <br><br>

                <strong>
                    Evening
                </strong>

                <br>

                ${doctor.evening}

            </div>

            <p class="fee">
                Consultation Fee:
                ₹${doctor.fee}
            </p>

            <button
                onclick="bookToken(${doctor.id})">

                GET TOKEN

            </button>

        `;


        doctorList.appendChild(card);

    });

}


function bookToken(doctorId) {

    localStorage.setItem(
        "selectedDoctor",
        doctorId
    );

    window.location.href =
        "token-booking.html";

}


state.addEventListener(
    "change",
    searchDoctors
);

district.addEventListener(
    "change",
    searchDoctors
);

department.addEventListener(
    "change",
    searchDoctors
);