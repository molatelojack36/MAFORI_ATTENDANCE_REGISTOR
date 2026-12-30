// ==========================================
// MAFORI FC
// PLAYER BIRTHDAY ALERTS
// birthdays.js
// ==========================================


/* ==========================================
   CHECK TODAY'S BIRTHDAYS
========================================== */

async function checkPlayerBirthdays() {

    try {

        const response =
            await fetch(
                "/api/birthdays/today"
            );


        let result;


        try {

            result =
                await response.json();

        }

        catch (error) {

            throw new Error(
                "The server returned an invalid birthday response."
            );

        }


        if (!response.ok) {

            throw new Error(
                result.message ||
                "Unable to check player birthdays."
            );

        }


        if (!result.success) {

            throw new Error(
                result.message ||
                "Unable to check player birthdays."
            );

        }


        const birthdays =
            Array.isArray(
                result.birthdays
            )
                ? result.birthdays
                : [];


        /* ======================================
           NO BIRTHDAYS TODAY
        ====================================== */

        if (
            birthdays.length ===
            0
        ) {

            console.log(
                "No player birthdays today."
            );


            return;

        }


        /* ======================================
           PREVENT REPEATED POPUP
        ====================================== */

        const todayKey =
            result.date ||
            new Date()
                .toISOString()
                .split("T")[0];


        const storageKey =
            `maforiBirthdayAlert_${todayKey}`;


        const alreadyShown =
            sessionStorage.getItem(
                storageKey
            );


        if (
            alreadyShown ===
            "shown"
        ) {

            return;

        }


        /* ======================================
           BUILD PLAYER BIRTHDAY MESSAGE
        ====================================== */

        let birthdayHtml =
            "";


        birthdays.forEach(
            player => {

                const fullName =
                    `${player.first_name || ""} ${player.last_name || ""}`
                        .trim();


                const nickname =
                    player.nickname
                        ? ` (${player.nickname})`
                        : "";


                const ageText =
                    player.age !== null &&
                    player.age !== undefined

                        ? ` turns ${player.age}`

                        : "";


                birthdayHtml += `

                    <div class="birthday">

                        <strong>

                            ${escapeBirthdayHtml(
                                fullName
                            )}
                            ${escapeBirthdayHtml(
                                nickname
                            )}

                        </strong>

                        <span>

                            ${escapeBirthdayHtml(
                                player.position ||
                                "Player"
                            )}

                            ${escapeBirthdayHtml(
                                ageText
                            )}

                        </span>

                    </div>

                `;

            }
        );


        /* ======================================
           ALERT TITLE
        ====================================== */

        const title =
            birthdays.length === 1

                ? "Birthday today"

                : "Birthdays today";


        /* ======================================
           SHOW SWEETALERT
        ====================================== */

        await Swal.fire({

            title:
                title,

            html: `

                <div>

                    ${birthdayHtml}

                </div>

            `,

            confirmButtonText:
                "Close",

            confirmButtonColor:
                "#ff9800",

            allowOutsideClick:
                true

        });


        /* ======================================
           MARK ALERT AS SHOWN
        ====================================== */

        sessionStorage.setItem(
            storageKey,
            "shown"
        );

    }

    catch (error) {

        console.error(
            "Birthday check error:",
            error
        );

    }

}


/* ==========================================
   HTML ESCAPE
========================================== */

function escapeBirthdayHtml(
    value
) {

    return String(
        value ?? ""
    )

        .replaceAll(
            "&",
            "&amp;"
        )

        .replaceAll(
            "<",
            "&lt;"
        )

        .replaceAll(
            ">",
            "&gt;"
        )

        .replaceAll(
            '"',
            "&quot;"
        )

        .replaceAll(
            "'",
            "&#039;"
        );

}


/* ==========================================
   INITIALIZE BIRTHDAY CHECK
========================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        checkPlayerBirthdays();

    }
);