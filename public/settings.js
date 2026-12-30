// ==========================================
// MAFORI FC ATTENDANCE REGISTER
// SETTINGS.JS
// ==========================================


document.addEventListener(
    "DOMContentLoaded",
    async () => {


        /* =====================================
           ELEMENTS
        ===================================== */

        const passwordForm =
            document.getElementById(
                "passwordForm"
            );


        const profileForm =
            document.getElementById(
                "profileForm"
            );


        const clubForm =
            document.getElementById(
                "clubForm"
            );


        /* =====================================
           GET LOGGED-IN USER
        ===================================== */

        let user;


        try {

            user =
                JSON.parse(
                    localStorage.getItem(
                        "user"
                    )
                );

        }

        catch (error) {

            user =
                null;

        }


        /* =====================================
           SESSION CHECK
        ===================================== */

        if (
            !user ||
            !user.id
        ) {

            await Swal.fire({

                icon:
                    "warning",

                title:
                    "Session expired",

                html: `

                    <div class="settings-message-popup">

                        <p>

                            Your login session has expired.

                        </p>

                        <span>

                            Please login again to continue
                            using Mafori FC Attendance Register.

                        </span>

                    </div>

                `,

                confirmButtonText:
                    "Go to login",

                confirmButtonColor:
                    "#f97316",

                allowOutsideClick:
                    false,

                allowEscapeKey:
                    false

            });


            window.location.href =
                "login.html";


            return;

        }


        /* =====================================
           LOAD USER INFORMATION
        ===================================== */

        const fullnameInput =
            document.getElementById(
                "fullname"
            );


        const usernameInput =
            document.getElementById(
                "username"
            );


        const roleInput =
            document.getElementById(
                "role"
            );


        if (fullnameInput) {

            fullnameInput.value =
                user.fullname ||
                "";

        }


        if (usernameInput) {

            usernameInput.value =
                user.username ||
                "";

        }


        if (roleInput) {

            roleInput.value =
                user.role ||
                "Administrator";

        }


        /* =====================================
           LOAD CLUB SETTINGS
           FROM LOCAL STORAGE
        ===================================== */

        loadLocalClubSettings();


        /* =====================================
           CHANGE PASSWORD
        ===================================== */

        if (passwordForm) {

            passwordForm.addEventListener(
                "submit",
                async function (event) {

                    event.preventDefault();


                    const currentPassword =
                        document
                            .getElementById(
                                "currentPassword"
                            )
                            .value
                            .trim();


                    const newPassword =
                        document
                            .getElementById(
                                "newPassword"
                            )
                            .value
                            .trim();


                    const confirmPassword =
                        document
                            .getElementById(
                                "confirmPassword"
                            )
                            .value
                            .trim();


                    /* =================================
                       EMPTY PASSWORDS
                    ================================= */

                    if (
                        !currentPassword ||
                        !newPassword ||
                        !confirmPassword
                    ) {

                        await Swal.fire({

                            icon:
                                "warning",

                            title:
                                "Missing password information",

                            text:
                                "Please complete all password fields.",

                            confirmButtonText:
                                "OK",

                            confirmButtonColor:
                                "#f97316"

                        });


                        return;

                    }


                    /* =================================
                       PASSWORD MATCH
                    ================================= */

                    if (
                        newPassword !==
                        confirmPassword
                    ) {

                        await Swal.fire({

                            icon:
                                "warning",

                            title:
                                "Passwords do not match",

                            html: `

                                <div class="settings-message-popup">

                                    <p>

                                        The new passwords do not match.

                                    </p>

                                    <span>

                                        Please enter the same password
                                        in both fields.

                                    </span>

                                </div>

                            `,

                            confirmButtonText:
                                "Try again",

                            confirmButtonColor:
                                "#f97316"

                        });


                        return;

                    }


                    /* =================================
                       PASSWORD LENGTH
                    ================================= */

                    if (
                        newPassword.length <
                        8
                    ) {

                        await Swal.fire({

                            icon:
                                "warning",

                            title:
                                "Password too short",

                            html: `

                                <div class="settings-message-popup">

                                    <p>

                                        Your new password is too short.

                                    </p>

                                    <span>

                                        Password must contain at least
                                        8 characters.

                                    </span>

                                </div>

                            `,

                            confirmButtonText:
                                "OK",

                            confirmButtonColor:
                                "#f97316"

                        });


                        return;

                    }


                    /* =================================
                       SAME PASSWORD CHECK
                    ================================= */

                    if (
                        currentPassword ===
                        newPassword
                    ) {

                        await Swal.fire({

                            icon:
                                "info",

                            title:
                                "Choose a new password",

                            text:
                                "Your new password should be different from your current password.",

                            confirmButtonText:
                                "OK",

                            confirmButtonColor:
                                "#f97316"

                        });


                        return;

                    }


                    /* =================================
                       CONFIRM PASSWORD CHANGE
                    ================================= */

                    const confirmation =
                        await Swal.fire({

                            title:
                                "Change your password?",

                            html: `

                                <div class="settings-confirm-popup">


                                    <p>

                                        Are you sure you want to change
                                        your administrator password?

                                    </p>


                                    <span>

                                        You will use the new password
                                        the next time you login.

                                    </span>

                                </div>

                            `,

                            showCancelButton:
                                true,

                            confirmButtonText:
                                "Change password",

                            cancelButtonText:
                                "Cancel",

                            confirmButtonColor:
                                "#f97316",

                            cancelButtonColor:
                                "#64748b",

                            reverseButtons:
                                true,

                            focusCancel:
                                true

                        });


                    if (
                        !confirmation.isConfirmed
                    ) {

                        return;

                    }


                    /* =================================
                       BUTTON LOADING
                    ================================= */

                    const submitButton =
                        passwordForm.querySelector(
                            "button[type='submit']"
                        );


                    const originalHTML =
                        submitButton
                            ? submitButton.innerHTML
                            : "";


                    if (submitButton) {

                        submitButton.disabled =
                            true;


                        submitButton.innerHTML = `


                            Updating Password...

                        `;

                    }


                    try {

                        const response =
                            await fetch(

                                "/api/change-password",

                                {

                                    method:
                                        "PUT",

                                    headers: {

                                        "Content-Type":
                                            "application/json"

                                    },

                                    body:
                                        JSON.stringify({

                                            user_id:
                                                user.id,

                                            current_password:
                                                currentPassword,

                                            new_password:
                                                newPassword

                                        })

                                }

                            );


                        let result;


                        try {

                            result =
                                await response.json();

                        }

                        catch (_) {

                            throw new Error(
                                "The server returned an invalid response."
                            );

                        }


                        if (
                            !response.ok ||
                            !result.success
                        ) {

                            throw new Error(

                                result.message ||
                                "Unable to change password."

                            );

                        }


                        /* =================================
                           SUCCESS
                        ================================= */

                        await Swal.fire({

                            title:
                                "Password changed",

                            html: `

                                <div class="settings-success-popup">

                                    <p>

                                        Your administrator password
                                        has been changed.

                                    </p>

                                </div>

                            `,

                            confirmButtonText:
                                "Done",

                            confirmButtonColor:
                                "#f97316",

                            timer:
                                2400,

                            timerProgressBar:
                                true

                        });


                        passwordForm.reset();

                    }

                    catch (error) {

                        console.error(
                            "Password update error:",
                            error
                        );


                        await Swal.fire({

                            icon:
                                "error",

                            title:
                                "Password update failed",

                            text:
                                error.message ||
                                "Server error. Please try again.",

                            confirmButtonText:
                                "Try again",

                            confirmButtonColor:
                                "#f97316"

                        });

                    }

                    finally {

                        if (submitButton) {

                            submitButton.disabled =
                                false;


                            submitButton.innerHTML =
                                originalHTML;

                        }

                    }

                }
            );

        }


        /* =====================================
           PROFILE SETTINGS
        ===================================== */

        if (profileForm) {

            profileForm.addEventListener(
                "submit",
                async function (event) {

                    event.preventDefault();


                    const fullname =
                        document
                            .getElementById(
                                "fullname"
                            )
                            .value
                            .trim();


                    const username =
                        document
                            .getElementById(
                                "username"
                            )
                            .value
                            .trim();


                    /* =================================
                       VALIDATE
                    ================================= */

                    if (
                        !fullname ||
                        !username
                    ) {

                        await Swal.fire({

                            icon:
                                "warning",

                            title:
                                "Missing information",

                            text:
                                "Please enter your full name and username.",

                            confirmButtonText:
                                "OK",

                            confirmButtonColor:
                                "#f97316"

                        });


                        return;

                    }


                    /* =================================
                       CONFIRM PROFILE
                    ================================= */

                    const confirmation =
                        await Swal.fire({

                            title:
                                "Save your profile?",

                            html: `

                                <div class="settings-confirm-popup">


                                    <p>

                                        Update administrator profile to

                                    </p>


                                    <strong>

                                        ${escapeSettingsHtml(
                                            fullname
                                        )}

                                    </strong>


                                    <span>

                                        @${escapeSettingsHtml(
                                            username
                                        )}

                                    </span>

                                </div>

                            `,

                            showCancelButton:
                                true,

                            confirmButtonText:
                                "Save profile",

                            cancelButtonText:
                                "Cancel",

                            confirmButtonColor:
                                "#f97316",

                            cancelButtonColor:
                                "#64748b",

                            reverseButtons:
                                true

                        });


                    if (
                        !confirmation.isConfirmed
                    ) {

                        return;

                    }


                    /* =================================
                       LOADING BUTTON
                    ================================= */

                    const submitButton =
                        profileForm.querySelector(
                            "button[type='submit']"
                        );


                    const originalHTML =
                        submitButton
                            ? submitButton.innerHTML
                            : "";


                    if (submitButton) {

                        submitButton.disabled =
                            true;


                        submitButton.innerHTML = `


                            Saving Profile...

                        `;

                    }


                    try {

                        const response =
                            await fetch(

                                `/api/users/${encodeURIComponent(
                                    user.id
                                )}`,

                                {

                                    method:
                                        "PUT",

                                    headers: {

                                        "Content-Type":
                                            "application/json"

                                    },

                                    body:
                                        JSON.stringify({

                                            fullname,
                                            username

                                        })

                                }

                            );


                        let result;


                        try {

                            result =
                                await response.json();

                        }

                        catch (_) {

                            throw new Error(
                                "The server returned an invalid response."
                            );

                        }


                        if (
                            !response.ok ||
                            !result.success
                        ) {

                            throw new Error(

                                result.message ||
                                "Unable to update profile."

                            );

                        }


                        /* =================================
                           UPDATE LOCAL USER
                        ================================= */

                        user.fullname =
                            fullname;


                        user.username =
                            username;


                        localStorage.setItem(

                            "user",

                            JSON.stringify(
                                user
                            )

                        );


                        /* =================================
                           SUCCESS
                        ================================= */

                        await Swal.fire({

                            title:
                                "Profile saved",

                            html: `

                                <div class="settings-success-popup">

                                    <div class="settings-success-badge">


                                        ${escapeSettingsHtml(
                                            fullname
                                        )}

                                    </div>


                                    <p>

                                        Your administrator profile
                                        has been updated.

                                    </p>

                                </div>

                            `,

                            confirmButtonText:
                                "Done",

                            confirmButtonColor:
                                "#f97316",

                            timer:
                                2400,

                            timerProgressBar:
                                true

                        });

                    }

                    catch (error) {

                        console.error(
                            "Profile update error:",
                            error
                        );


                        await Swal.fire({

                            icon:
                                "error",

                            title:
                                "Profile update failed",

                            text:
                                error.message ||
                                "Server error. Please try again.",

                            confirmButtonText:
                                "Try again",

                            confirmButtonColor:
                                "#f97316"

                        });

                    }

                    finally {

                        if (submitButton) {

                            submitButton.disabled =
                                false;


                            submitButton.innerHTML =
                                originalHTML;

                        }

                    }

                }
            );

        }


        /* =====================================
           CLUB SETTINGS
        ===================================== */

        if (clubForm) {

            clubForm.addEventListener(
                "submit",
                async function (event) {

                    event.preventDefault();


                    const clubName =
                        document
                            .getElementById(
                                "clubName"
                            )
                            .value
                            .trim();


                    const systemTitle =
                        document
                            .getElementById(
                                "systemTitle"
                            )
                            .value
                            .trim();


                    /* =================================
                       VALIDATE
                    ================================= */

                    if (
                        !clubName ||
                        !systemTitle
                    ) {

                        await Swal.fire({

                            icon:
                                "warning",

                            title:
                                "Missing club information",

                            text:
                                "Please enter the club name and system title.",

                            confirmButtonText:
                                "OK",

                            confirmButtonColor:
                                "#f97316"

                        });


                        return;

                    }


                    /* =================================
                       CONFIRM
                    ================================= */

                    const confirmation =
                        await Swal.fire({

                            title:
                                "Save club details?",

                            html: `

                                <div class="settings-confirm-popup">


                                    <strong>

                                        ${escapeSettingsHtml(
                                            clubName
                                        )}

                                    </strong>


                                    <span>

                                        ${escapeSettingsHtml(
                                            systemTitle
                                        )}

                                    </span>

                                </div>

                            `,

                            showCancelButton:
                                true,

                            confirmButtonText:
                                "Save settings",

                            cancelButtonText:
                                "Cancel",

                            confirmButtonColor:
                                "#f97316",

                            cancelButtonColor:
                                "#64748b",

                            reverseButtons:
                                true

                        });


                    if (
                        !confirmation.isConfirmed
                    ) {

                        return;

                    }


                    /* =================================
                       SAVE LOCALLY
                    ================================= */

                    const clubSettings = {

                        clubName,
                        systemTitle

                    };


                    localStorage.setItem(

                        "maforiClubSettings",

                        JSON.stringify(
                            clubSettings
                        )

                    );


                    /* =================================
                       SUCCESS
                    ================================= */

                    await Swal.fire({

                        title:
                            "Club details saved",

                        html: `

                            <div class="settings-success-popup">

                                <div class="settings-success-badge">


                                    ${escapeSettingsHtml(
                                        clubName
                                    )}

                                </div>


                                <p>

                                    Club settings have been
                                    saved successfully on this browser.

                                </p>

                            </div>

                        `,

                        confirmButtonText:
                            "Done",

                        confirmButtonColor:
                            "#f97316",

                        timer:
                            2400,

                        timerProgressBar:
                            true

                    });

                }
            );

        }

    }
);


/* =====================================
   LOAD LOCAL CLUB SETTINGS
===================================== */

function loadLocalClubSettings() {

    try {

        const storedSettings =
            JSON.parse(
                localStorage.getItem(
                    "maforiClubSettings"
                )
            );


        if (!storedSettings) {

            return;

        }


        const clubName =
            document.getElementById(
                "clubName"
            );


        const systemTitle =
            document.getElementById(
                "systemTitle"
            );


        if (
            clubName &&
            storedSettings.clubName
        ) {

            clubName.value =
                storedSettings.clubName;

        }


        if (
            systemTitle &&
            storedSettings.systemTitle
        ) {

            systemTitle.value =
                storedSettings.systemTitle;

        }

    }

    catch (error) {

        console.error(
            "Unable to load local club settings:",
            error
        );

    }

}


/* =====================================
   ESCAPE HTML
===================================== */

function escapeSettingsHtml(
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