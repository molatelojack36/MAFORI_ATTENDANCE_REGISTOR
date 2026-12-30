// ==========================================
// MAFORI FC ATTENDANCE REGISTER
// DASHBOARD.JS
// ==========================================


/* ==========================================
   LOAD DASHBOARD STATISTICS
========================================== */

async function loadDashboardStatistics() {

    try {

        const response =
            await fetch(
                "/api/dashboard/statistics"
            );


        const result =
            await response.json();


        if (
            !response.ok ||
            !result.success
        ) {

            console.error(
                result.message ||
                "Unable to load dashboard statistics."
            );

            return;

        }


        const stats =
            result.statistics;


        document
            .getElementById(
                "totalPlayers"
            )
            .textContent =
                stats.totalPlayers ?? 0;


        document
            .getElementById(
                "presentToday"
            )
            .textContent =
                stats.present ?? 0;


        document
            .getElementById(
                "absentToday"
            )
            .textContent =
                stats.absent ?? 0;


        document
            .getElementById(
                "excusedToday"
            )
            .textContent =
                stats.excused ?? 0;


        document
            .getElementById(
                "attendanceRate"
            )
            .textContent =
                `${stats.attendanceRate ?? 0}%`;


        document.getElementById("presentCount").textContent =
            stats.present ?? 0;


        document.getElementById("unmarkedToday").textContent =
            stats.unmarked ?? 0;


        const total =
            Math.max(
                stats.totalPlayers,
                1
            );


        const setBar =
            (id, count) => {

                document.getElementById(id).style.width =
                    `${count / total * 100}%`;

            };


        setBar("barPresent", stats.present);

        setBar("barAbsent", stats.absent);

        setBar("barExcused", stats.excused);


    }

    catch (error) {

        console.error(
            "Dashboard Error:",
            error
        );

    }

}


/* ==========================================
   DISPLAY TODAY'S DATE
========================================== */

function displayToday() {

    const todayElement =
        document.getElementById(
            "today"
        );


    if (!todayElement) {

        return;

    }


    const today =
        new Date();


    todayElement.textContent =
        today.toLocaleDateString(
            "en-ZA",
            {

                weekday:
                    "long",

                day:
                    "numeric",

                month:
                    "long",

                year:
                    "numeric"

            }
        );

}


/* ==========================================
   INITIALIZE DASHBOARD
========================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        displayToday();

        loadDashboardStatistics();

    }
);