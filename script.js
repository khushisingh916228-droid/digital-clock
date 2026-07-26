const clock =
    document.getElementById(
        "clock"
    );

const dateDisplay =
    document.getElementById(
        "date"
    );

const citySelect =
    document.getElementById(
        "citySelect"
    );

// World cities and time zones
const cities =
    {
        "India (Kolkata)":
            "Asia/Kolkata",

        "USA (New York)":
            "America/New_York",

        "UK (London)":
            "Europe/London",

        "Japan (Tokyo)":
            "Asia/Tokyo",

        "Australia (Sydney)":
            "Australia/Sydney",

        "UAE (Dubai)":
            "Asia/Dubai",

        "France (Paris)":
            "Europe/Paris",

        "Russia (Moscow)":
            "Europe/Moscow",

        "China (Beijing)":
            "Asia/Shanghai",

        "Brazil (Rio)":
            "America/Sao_Paulo"
    };

// Add cities to dropdown
for (
    let city in cities
) {

    let option =
        document.createElement(
            "option"
        );

    option.value =
        cities[city];

    option.text =
        city;

    citySelect.appendChild(
        option
    );
}

// Default city
citySelect.value =
    "Asia/Kolkata";

function updateClock() {

    const selectedZone =
        citySelect.value;

    const now =
        new Date();

    const time =
        now.toLocaleTimeString(
            "en-US",
            {
                timeZone:
                    selectedZone,
                hour:
                    "2-digit",
                minute:
                    "2-digit",
                second:
                    "2-digit",
                hour12:
                    false
            }
        );

    const date =
        now.toLocaleDateString(
            "en-US",
            {
                timeZone:
                    selectedZone,
                weekday:
                    "long",
                year:
                    "numeric",
                month:
                    "long",
                day:
                    "numeric"
            }
        );

    clock.innerHTML =
        time;

    dateDisplay.innerHTML =
        date;
}

setInterval(
    updateClock,
    1000
);

updateClock();
