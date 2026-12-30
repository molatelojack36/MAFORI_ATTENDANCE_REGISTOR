// ==========================================
// MAFORI FC
// VIEW PLAYERS
// ==========================================


// Store players here so that we can use
// player information inside the delete popup.

let allPlayers = [];


// ==========================================
// LOAD ALL PLAYERS
// ==========================================

async function loadPlayers() {

    const table =
        document.getElementById(
            "playersTable"
        );


    /* ======================================
       SHOW LOADING
    ====================================== */

    table.innerHTML = `

        <tr>

            <td
                colspan="8"
                class="no-data"
            >


                Loading players...

            </td>

        </tr>

    `;


    try {

        const response =
            await fetch(
                "/api/players"
            );


        if (!response.ok) {

            throw new Error(
                "Failed to load players."
            );

        }


        const players =
            await response.json();


        console.log(
            "Players:",
            players
        );


        allPlayers =
            Array.isArray(players)
                ? players
                : [];


        displayPlayers(
            allPlayers
        );

    }

    catch (error) {

        console.error(
            "Error loading players:",
            error
        );


        table.innerHTML = `

            <tr>

                <td
                    colspan="8"
                    class="no-data"
                >

                    Unable to load players.

                </td>

            </tr>

        `;


        await Swal.fire({

            icon:
                "error",

            title:
                "Unable to load players",

            html: `

                <div>

                    We could not load the Mafori FC
                    player list.

                    <br><br>

                    Please check your connection
                    and try again.

                </div>

            `,

            confirmButtonText:
                "Try again",

            confirmButtonColor:
                "#ff9800",

            background:
                "#ffffff",

            customClass: {

                popup:
                    "mafori-popup",

                confirmButton:
                    "mafori-confirm-button"

            }

        }).then(result => {

            if (result.isConfirmed) {

                loadPlayers();

            }

        });

    }

}


// ==========================================
// DISPLAY PLAYERS
// ==========================================

function displayPlayers(
    players
) {

    const table =
        document.getElementById(
            "playersTable"
        );


    table.innerHTML =
        "";


    /* ======================================
       NO PLAYERS
    ====================================== */

    if (
        !players ||
        players.length === 0
    ) {

        table.innerHTML = `

            <tr>

                <td
                    colspan="8"
                    class="no-data"
                >


                    No players registered.

                </td>

            </tr>

        `;


        return;

    }


    /* ======================================
       DISPLAY EACH PLAYER
    ====================================== */

    players.forEach(
        (
            player,
            index
        ) => {


            const firstName =
                escapeHtml(
                    player.first_name ||
                    ""
                );


            const lastName =
                escapeHtml(
                    player.last_name ||
                    ""
                );


            const nickname =
                escapeHtml(
                    player.nickname ||
                    "-"
                );


            const position =
                escapeHtml(
                    player.position ||
                    "-"
                );


            const dateOfBirth =
                escapeHtml(
                    player.date_of_birth ||
                    "-"
                );


            const status =
                escapeHtml(
                    player.status ||
                    "Inactive"
                );


            const statusClass =
                player.status ===
                "Active"

                    ? "active-status"

                    : "inactive-status";


            table.innerHTML += `

                <tr>

                    <td>
                        ${index + 1}
                    </td>


                    <td>
                        ${firstName}
                    </td>


                    <td>
                        ${lastName}
                    </td>


                    <td>
                        ${nickname}
                    </td>


                    <td>
                        ${position}
                    </td>


                    <td>
                        ${dateOfBirth}
                    </td>


                    <td>

                        <span
                            class="
                                status
                                ${statusClass}
                            "
                        >

                            ${status}

                        </span>

                    </td>


                    <td>


                        <!-- EDIT -->

                        <button
                            type="button"
                            class="action-btn edit"
                            onclick="editPlayer(${Number(player.id)})"
                            title="Edit player"
                        >

                            Edit

                        </button>


                        <!-- DELETE -->

                        <button
                            type="button"
                            class="action-btn delete"
                            onclick="deletePlayer(${Number(player.id)})"
                            title="Remove player"
                        >

                            Remove

                        </button>


                    </td>

                </tr>

            `;

        }
    );

}


// ==========================================
// LOAD PLAYERS IMMEDIATELY
// ==========================================

loadPlayers();


// ==========================================
// SEARCH PLAYERS
// ==========================================

const searchInput =
    document.getElementById(
        "searchInput"
    );


if (searchInput) {

    searchInput.addEventListener(
        "input",
        () => {


            const filter =
                searchInput
                    .value
                    .toLowerCase()
                    .trim();


            const rows =
                document.querySelectorAll(
                    "#playersTable tr"
                );


            rows.forEach(
                row => {


                    row.style.display =
                        row
                            .innerText
                            .toLowerCase()
                            .includes(
                                filter
                            )

                            ? ""

                            : "none";

                }
            );

        }
    );

}


// ==========================================
// EDIT PLAYER
// ==========================================

function editPlayer(
    id
) {

    window.location.href =
        `edit-player.html?id=${id}`;

}


// ==========================================
// DELETE PLAYER
// ==========================================

async function deletePlayer(
    id
) {


    /* ======================================
       FIND PLAYER
    ====================================== */

    const player =
        allPlayers.find(
            item =>
                Number(item.id) ===
                Number(id)
        );


    const playerName =
        player

            ? `${player.first_name || ""} ${player.last_name || ""}`.trim()

            : "this player";


    const safePlayerName =
        escapeHtml(
            playerName
        );


    /* ======================================
       DELETE CONFIRMATION POPUP
    ====================================== */

    const confirmation =
        await Swal.fire({

            icon:
                "warning",

            title:
                "Remove this player?",

            html: `

                <div class="delete-player-popup">


                    <p>

                        Are you sure you want to remove

                    </p>


                    <strong>

                        ${safePlayerName}

                    </strong>


                    <span>

                        This player will be permanently
                        removed from the Mafori FC database.

                    </span>


                    <div class="delete-warning">


                        This action cannot be undone.

                    </div>


                </div>

            `,

            showCancelButton:
                true,

            confirmButtonText:
                "Yes, remove player",

            cancelButtonText:
                "Cancel",

            confirmButtonColor:
                "#dc3545",

            cancelButtonColor:
                "#071a35",

            reverseButtons:
                true,

            focusCancel:
                true,

            allowOutsideClick:
                false,

            customClass: {

                popup:
                    "mafori-popup",

                confirmButton:
                    "delete-confirm-button",

                cancelButton:
                    "delete-cancel-button"

            }

        });


    /* ======================================
       CANCELLED
    ====================================== */

    if (
        !confirmation.isConfirmed
    ) {

        return;

    }


    /* ======================================
       SHOW DELETING POPUP
    ====================================== */

    Swal.fire({

        title:
            "Removing player...",

        html: `

            <div class="deleting-player-popup">


                <p>

                    Please wait while

                    <strong>
                        ${safePlayerName}
                    </strong>

                    is removed.

                </p>

            </div>

        `,

        showConfirmButton:
            false,

        allowOutsideClick:
            false,

        allowEscapeKey:
            false,

        customClass: {

            popup:
                "mafori-popup"

        }

    });


    /* ======================================
       DELETE FROM SERVER
    ====================================== */

    try {

        const response =
            await fetch(

                `/api/players/${id}`,

                {

                    method:
                        "DELETE"

                }

            );


        let result;


        try {

            result =
                await response.json();

        }

        catch (_) {

            result = {

                success:
                    false,

                message:
                    "The server returned an invalid response."

            };

        }


        /* ======================================
           DELETE FAILED
        ====================================== */

        if (
            !response.ok ||
            !result.success
        ) {

            throw new Error(

                result.message ||
                "Unable to remove player."

            );

        }


        /* ======================================
           UPDATE LOCAL PLAYER ARRAY
        ====================================== */

        allPlayers =
            allPlayers.filter(
                item =>
                    Number(item.id) !==
                    Number(id)
            );


        /* ======================================
           SUCCESS POPUP
        ====================================== */

        await Swal.fire({

            title:
                "Player removed",

            html: `

                <div class="delete-success-popup">


                    <div class="delete-success-name">


                        ${safePlayerName}

                    </div>


                    <p>

                        The player has been removed
                        successfully from Mafori FC.

                    </p>


                </div>

            `,

            confirmButtonText:
                "Done",

            confirmButtonColor:
                "#ff9800",

            timer:
                2500,

            timerProgressBar:
                true,

            customClass: {

                popup:
                    "mafori-popup"

            }

        });


        /* ======================================
           RELOAD PLAYER LIST
        ====================================== */

        loadPlayers();

    }

    catch (error) {

        console.error(
            "Delete Player Error:",
            error
        );


        await Swal.fire({

            icon:
                "error",

            title:
                "Unable to remove player",

            html: `

                <div class="error-player-popup">

                    <p>

                        ${escapeHtml(
                            error.message ||
                            "Something went wrong while removing the player."
                        )}

                    </p>

                    <span>

                        Please try again.

                    </span>

                </div>

            `,

            confirmButtonText:
                "Try again",

            confirmButtonColor:
                "#ff9800",

            customClass: {

                popup:
                    "mafori-popup"

            }

        });

    }

}


// ==========================================
// ESCAPE HTML
// ==========================================

function escapeHtml(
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