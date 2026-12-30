// ==========================================
// MAFORI FC
// ADD PLAYER
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const playerForm =
            document.getElementById(
                "playerForm"
            );


        if (!playerForm) {
            return;
        }


        const submitButton =
            playerForm.querySelector(
                "button[type='submit']"
            );


        playerForm.addEventListener(
            "submit",
            async (e) => {

                e.preventDefault();


                const player = {

                    first_name:
                        document
                            .getElementById(
                                "first_name"
                            )
                            .value
                            .trim(),

                    last_name:
                        document
                            .getElementById(
                                "last_name"
                            )
                            .value
                            .trim(),

                    nickname:
                        document
                            .getElementById(
                                "nickname"
                            )
                            .value
                            .trim(),

                    position:
                        document
                            .getElementById(
                                "position"
                            )
                            .value,

                    date_of_birth:
                        document
                            .getElementById(
                                "date_of_birth"
                            )
                            .value,

                    status:
                        document
                            .getElementById(
                                "status"
                            )
                            .value

                };


                /* =====================================
                   VALIDATION
                ===================================== */

                if (
                    !player.first_name ||
                    !player.last_name ||
                    !player.position
                ) {

                    await Swal.fire({

                        icon:
                            "warning",

                        title:
                            "Missing information",

                        text:
                            "Please enter the player's first name, last name and position.",

                        confirmButtonText:
                            "OK",

                        confirmButtonColor:
                            "#ff7a00"

                    });


                    return;

                }


                /* =====================================
                   CONFIRM ADD PLAYER
                ===================================== */

                const confirmation =
                    await Swal.fire({

                        title:
                            "Add this player?",

                        html: `

                            <p>
                                You are about to add
                            </p>

                            <strong>
                                ${escapePlayerHtml(
                                    player.first_name
                                )}
                                ${escapePlayerHtml(
                                    player.last_name
                                )}
                            </strong>

                            <p>
                                ${escapePlayerHtml(
                                    player.position
                                )}
                            </p>

                        `,

                        showCancelButton:
                            true,

                        confirmButtonText:
                            "Yes, add player",

                        cancelButtonText:
                            "Cancel",

                        confirmButtonColor:
                            "#ff7a00",

                        cancelButtonColor:
                            "#64748b"

                    });


                if (
                    !confirmation.isConfirmed
                ) {

                    return;

                }


                /* =====================================
                   LOADING BUTTON
                ===================================== */

                const originalButtonHTML =
                    submitButton
                        ? submitButton.innerHTML
                        : "";


                if (submitButton) {

                    submitButton.disabled =
                        true;


                    submitButton.innerHTML = `


                        Adding Player...

                    `;

                }


                try {

                    const response =
                        await fetch(

                            "/api/players",

                            {

                                method:
                                    "POST",

                                headers: {

                                    "Content-Type":
                                        "application/json"

                                },

                                body:
                                    JSON.stringify(
                                        player
                                    )

                            }

                        );


                    const result =
                        await response.json();


                    /* =====================================
                       FAILED
                    ===================================== */

                    if (
                        !response.ok ||
                        !result.success
                    ) {

                        await Swal.fire({

                            icon:
                                "error",

                            title:
                                "Unable to add player",

                            text:
                                result.message ||
                                "Something went wrong while adding the player.",

                            confirmButtonText:
                                "Try again",

                            confirmButtonColor:
                                "#ff7a00"

                        });


                        return;

                    }


                    /* =====================================
                       SUCCESS
                    ===================================== */

                    await Swal.fire({

                        title:
                            "Player added",

                        html: `

                            <p>
                                <strong>
                                    ${escapePlayerHtml(
                                        player.first_name
                                    )}
                                    ${escapePlayerHtml(
                                        player.last_name
                                    )}
                                </strong>
                            </p>

                            <p>
                                has been added to the squad.
                            </p>

                        `,

                        confirmButtonText:
                            "Done",

                        confirmButtonColor:
                            "#ff7a00",

                        timer:
                            2200,

                        timerProgressBar:
                            true

                    });


                    playerForm.reset();

                }

                catch (error) {

                    console.error(
                        "Add player error:",
                        error
                    );


                    await Swal.fire({

                        icon:
                            "error",

                        title:
                            "Connection error",

                        text:
                            "Unable to connect to the server.",

                        confirmButtonText:
                            "OK",

                        confirmButtonColor:
                            "#ff7a00"

                    });

                }

                finally {

                    if (submitButton) {

                        submitButton.disabled =
                            false;


                        submitButton.innerHTML =
                            originalButtonHTML;

                    }

                }

            }
        );

    }
);


/* ==========================================
   ESCAPE HTML
========================================== */

function escapePlayerHtml(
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