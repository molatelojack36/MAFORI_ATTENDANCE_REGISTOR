/* =====================================================
   MAFORI FC ATTENDANCE REGISTER
   REMOVE PLAYER PAGE
===================================================== */


document.addEventListener(
    "DOMContentLoaded",
    () => {

        /* ==========================================
           ELEMENTS
        ========================================== */

        const playerTable =
            document.getElementById(
                "playerTable"
            );


        const searchPlayer =
            document.getElementById(
                "searchPlayer"
            );


        /*
           Local copy of players loaded
           from Supabase through server.js
        */

        let players = [];


        /* ==========================================
           LOAD PLAYERS FROM DATABASE
        ========================================== */

        async function loadPlayers() {

            if (!playerTable) {

                console.error(
                    "playerTable element not found."
                );

                return;

            }


            /*
               Loading message
            */

            playerTable.innerHTML = `

                <tr>

                    <td
                        colspan="8"
                        class="empty-message"
                    >


                        Loading players...

                    </td>

                </tr>

            `;


            try {

                const response =
                    await fetch(
                        "/api/players",
                        {
                            method:
                                "GET",

                            headers: {
                                "Accept":
                                    "application/json"
                            }
                        }
                    );


                /*
                   Try reading server response.
                */

                const result =
                    await response.json();


                console.log(
                    "Players API response:",
                    result
                );


                /*
                   HTTP error
                */

                if (!response.ok) {

                    throw new Error(
                        result.message ||
                        "Failed to load players."
                    );

                }


                /*
                   Your current server normally
                   returns the players array directly:

                   [
                       {...},
                       {...}
                   ]

                   But this also supports:

                   {
                       success: true,
                       players: [...]
                   }
                */

                if (
                    Array.isArray(
                        result
                    )
                ) {

                    players =
                        result;

                }

                else if (
                    result &&
                    Array.isArray(
                        result.players
                    )
                ) {

                    players =
                        result.players;

                }

                else if (
                    result &&
                    Array.isArray(
                        result.data
                    )
                ) {

                    players =
                        result.data;

                }

                else {

                    players = [];

                }


                console.log(
                    "Loaded players:",
                    players
                );


                displayPlayers(
                    players
                );

            }

            catch (error) {

                console.error(
                    "Load players error:",
                    error
                );


                playerTable.innerHTML = `

                    <tr>

                        <td
                            colspan="8"
                            class="empty-message"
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

                    text:
                        error.message ||
                        "Could not load players from the database.",

                    confirmButtonText:
                        "OK",

                    confirmButtonColor:
                        "#ff7a00"

                });

            }

        }


        /* ==========================================
           DISPLAY PLAYERS
        ========================================== */

        function displayPlayers(
            playerList
        ) {

            if (!playerTable) {

                return;

            }


            playerTable.innerHTML =
                "";


            /*
               No players
            */

            if (
                !Array.isArray(
                    playerList
                ) ||
                playerList.length === 0
            ) {

                playerTable.innerHTML = `

                    <tr>

                        <td
                            colspan="8"
                            class="empty-message"
                        >


                            No players found.

                        </td>

                    </tr>

                `;


                return;

            }


            /*
               Create player rows
            */

            playerList.forEach(
                (
                    player,
                    index
                ) => {

                    const row =
                        document.createElement(
                            "tr"
                        );


                    const status =
                        player.status ||
                        "Active";


                    const statusClass =
                        String(
                            status
                        ).toLowerCase() ===
                        "active"

                            ? "status-active"

                            : "status-inactive";


                    const firstName =
                        player.first_name ||
                        "";


                    const lastName =
                        player.last_name ||
                        "";


                    const fullName =
                        `${firstName} ${lastName}`
                            .trim() ||
                        "-";


                    const nickname =
                        player.nickname ||
                        "-";


                    const position =
                        player.position ||
                        "-";


                    const dateOfBirth =
                        player.date_of_birth ||
                        "-";


                    row.innerHTML = `

                        <td>
                            ${index + 1}
                        </td>


                        <td>
                            ${escapeRemoveHtml(
                                player.id
                            )}
                        </td>


                        <td>

                            <strong>

                                ${escapeRemoveHtml(
                                    fullName
                                )}

                            </strong>

                        </td>


                        <td>

                            ${escapeRemoveHtml(
                                nickname
                            )}

                        </td>


                        <td>

                            ${escapeRemoveHtml(
                                position
                            )}

                        </td>


                        <td>

                            ${escapeRemoveHtml(
                                dateOfBirth
                            )}

                        </td>


                        <td>

                            <span
                                class="${statusClass}"
                            >

                                ${escapeRemoveHtml(
                                    status
                                )}

                            </span>

                        </td>


                        <td>

                            <button
                                type="button"
                                class="remove-button"
                                data-player-id="${escapeRemoveHtml(
                                    player.id
                                )}"
                            >


                                Remove

                            </button>

                        </td>

                    `;


                    playerTable.appendChild(
                        row
                    );

                }
            );

        }


        /* ==========================================
           REMOVE BUTTON EVENT
        ========================================== */

        if (playerTable) {

            playerTable.addEventListener(
                "click",
                event => {

                    const button =
                        event.target.closest(
                            ".remove-button"
                        );


                    if (!button) {

                        return;

                    }


                    const playerId =
                        button.dataset.playerId;


                    removePlayer(
                        playerId
                    );

                }
            );

        }


        /* ==========================================
           SEARCH PLAYERS
        ========================================== */

        if (searchPlayer) {

            searchPlayer.addEventListener(
                "input",
                () => {

                    const search =
                        searchPlayer
                            .value
                            .toLowerCase()
                            .trim();


                    /*
                       Empty search shows all
                       players again.
                    */

                    if (!search) {

                        displayPlayers(
                            players
                        );

                        return;

                    }


                    const filteredPlayers =
                        players.filter(
                            player => {

                                const fullName =
                                    `${player.first_name || ""} ${player.last_name || ""}`
                                        .toLowerCase();


                                const firstName =
                                    String(
                                        player.first_name ||
                                        ""
                                    )
                                        .toLowerCase();


                                const lastName =
                                    String(
                                        player.last_name ||
                                        ""
                                    )
                                        .toLowerCase();


                                const nickname =
                                    String(
                                        player.nickname ||
                                        ""
                                    )
                                        .toLowerCase();


                                const position =
                                    String(
                                        player.position ||
                                        ""
                                    )
                                        .toLowerCase();


                                const id =
                                    String(
                                        player.id ||
                                        ""
                                    )
                                        .toLowerCase();


                                const status =
                                    String(
                                        player.status ||
                                        ""
                                    )
                                        .toLowerCase();


                                return (

                                    fullName.includes(
                                        search
                                    ) ||

                                    firstName.includes(
                                        search
                                    ) ||

                                    lastName.includes(
                                        search
                                    ) ||

                                    nickname.includes(
                                        search
                                    ) ||

                                    position.includes(
                                        search
                                    ) ||

                                    id.includes(
                                        search
                                    ) ||

                                    status.includes(
                                        search
                                    )

                                );

                            }
                        );


                    displayPlayers(
                        filteredPlayers
                    );

                }
            );

        }


        /* ==========================================
           REMOVE PLAYER
        ========================================== */

        window.removePlayer =
            async function (
                playerId
            ) {

                const player =
                    players.find(
                        p =>
                            Number(
                                p.id
                            ) ===
                            Number(
                                playerId
                            )
                    );


                if (!player) {

                    await Swal.fire({

                        icon:
                            "error",

                        title:
                            "Player not found",

                        text:
                            "The selected player could not be found.",

                        confirmButtonText:
                            "OK",

                        confirmButtonColor:
                            "#ff7a00"

                    });


                    return;

                }


                const playerName =
                    `${player.first_name || ""} ${player.last_name || ""}`
                        .trim();


                /* ======================================
                   CONFIRM REMOVE
                ====================================== */

                const confirmation =
                    await Swal.fire({

                        title:
                            "Remove this player?",

                        html: `

                            <div class="remove-player-popup">


                                <p>
                                    You are about to remove
                                </p>

                                <strong>

                                    ${escapeRemoveHtml(
                                        playerName
                                    )}

                                </strong>

                                <span>
                                    This action cannot be undone.
                                </span>

                            </div>

                        `,

                        showCancelButton:
                            true,

                        confirmButtonText:
                            "Yes, remove",

                        cancelButtonText:
                            "Cancel",

                        confirmButtonColor:
                            "#dc3545",

                        cancelButtonColor:
                            "#64748b",

                        reverseButtons:
                            true,

                        focusCancel:
                            true,

                        showClass: {

                            popup:
                                "remove-popup-in"

                        },

                        hideClass: {

                            popup:
                                "remove-popup-out"

                        }

                    });


                if (
                    !confirmation.isConfirmed
                ) {

                    return;

                }


                /* ======================================
                   LOADING POPUP
                ====================================== */

                Swal.fire({

                    title:
                        "Removing player...",

                    html: `

                        <div class="remove-loading">


                            <p>

                                Removing
                                ${escapeRemoveHtml(
                                    playerName
                                )}...

                            </p>

                        </div>

                    `,

                    showConfirmButton:
                        false,

                    allowOutsideClick:
                        false,

                    allowEscapeKey:
                        false

                });


                try {

                    const response =
                        await fetch(
                            `/api/players/${encodeURIComponent(
                                playerId
                            )}`,
                            {
                                method:
                                    "DELETE"
                            }
                        );


                    const result =
                        await response.json();


                    console.log(
                        "Delete response:",
                        result
                    );


                    if (
                        !response.ok ||
                        (
                            result.success ===
                            false
                        )
                    ) {

                        throw new Error(
                            result.message ||
                            "Failed to remove player."
                        );

                    }


                    /*
                       Remove player from local list.
                    */

                    players =
                        players.filter(
                            p =>
                                Number(
                                    p.id
                                ) !==
                                Number(
                                    playerId
                                )
                        );


                    /*
                       Display current search results
                       correctly after deletion.
                    */

                    if (
                        searchPlayer &&
                        searchPlayer.value.trim()
                    ) {

                        searchPlayer.dispatchEvent(
                            new Event(
                                "input"
                            )
                        );

                    }

                    else {

                        displayPlayers(
                            players
                        );

                    }


                    /* ======================================
                       SUCCESS
                    ====================================== */

                    await Swal.fire({

                        title:
                            "Player removed",

                        html: `

                            <div class="remove-success-popup">

                                <div class="remove-success-name">


                                    ${escapeRemoveHtml(
                                        playerName
                                    )}

                                </div>

                                <p>
                                    The player has been removed
                                    from the Mafori FC register.
                                </p>

                            </div>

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

                }

                catch (error) {

                    console.error(
                        "Remove player error:",
                        error
                    );


                    await Swal.fire({

                        icon:
                            "error",

                        title:
                            "Unable to remove player",

                        text:
                            error.message ||
                            "Something went wrong.",

                        confirmButtonText:
                            "OK",

                        confirmButtonColor:
                            "#ff7a00"

                    });

                }

            };


        /* ==========================================
           ESCAPE HTML
        ========================================== */

        function escapeRemoveHtml(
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
           INITIAL LOAD
        ========================================== */

        loadPlayers();

    }
);