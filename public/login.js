document.addEventListener(
    "DOMContentLoaded",
    () => {

        const loginForm =
            document.getElementById(
                "loginForm"
            );


        const loginButton =
            loginForm
                ? loginForm.querySelector(
                    "button[type='submit']"
                )
                : null;


        const togglePassword =
            document.getElementById(
                "togglePassword"
            );


        const passwordInput =
            document.getElementById(
                "password"
            );


        if (!loginForm) {

            return;

        }


        /* =====================================
           END ANY OLD SESSION

           Every Logout button opens this page,
           so the server session ends here.
        ===================================== */

        const pageShown =
            document.prerendering

                ? new Promise(
                    resolve =>
                        document.addEventListener(
                            "prerenderingchange",
                            resolve,
                            {
                                once:
                                    true
                            }
                        )
                )

                : Promise.resolve();


        const logoutFinished =
            pageShown
                .then(
                    () =>
                        fetch(
                            "/api/logout",
                            {
                                method:
                                    "POST"
                            }
                        )
                )
                .catch(
                    () => {}
                );


        /* =====================================
           PASSWORD TOGGLE
        ===================================== */

        if (
            togglePassword &&
            passwordInput
        ) {

            togglePassword.addEventListener(
                "click",
                () => {

                    const isPassword =
                        passwordInput.type ===
                        "password";


                    passwordInput.type =
                        isPassword
                            ? "text"
                            : "password";


                    togglePassword.innerHTML =
                        isPassword

                            ? "Hide"

                            : "Show";

                }
            );

        }


        /* =====================================
           LOGIN
        ===================================== */

        loginForm.addEventListener(
            "submit",
            async (e) => {

                e.preventDefault();


                const username =
                    document
                        .getElementById(
                            "username"
                        )
                        .value
                        .trim();


                const password =
                    document
                        .getElementById(
                            "password"
                        )
                        .value
                        .trim();


                /* =====================================
                   VALIDATION
                ===================================== */

                if (
                    !username ||
                    !password
                ) {

                    await Swal.fire({

                        icon:
                            "warning",

                        title:
                            "Missing login details",

                        html: `

                            <div class="login-alert-message">


                                <p>

                                    Please enter both your
                                    username and password.

                                </p>

                            </div>

                        `,

                        confirmButtonText:
                            "OK",

                        confirmButtonColor:
                            "#ff7a00",

                        customClass: {

                            popup:
                                "login-popup"

                        }

                    });


                    return;

                }


                /* =====================================
                   BUTTON LOADING STATE
                ===================================== */

                const originalButtonHTML =
                    loginButton
                        ? loginButton.innerHTML
                        : "";


                if (loginButton) {

                    loginButton.disabled =
                        true;


                    loginButton.innerHTML = `


                        Signing In...

                    `;

                }


                try {

                    await logoutFinished;


                    const response =
                        await fetch(

                            "/api/login",

                            {

                                method:
                                    "POST",

                                headers: {

                                    "Content-Type":
                                        "application/json"

                                },

                                body:
                                    JSON.stringify({

                                        username,
                                        password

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


                    /* =====================================
                       LOGIN FAILED
                    ===================================== */

                    if (
                        !response.ok ||
                        !result.success
                    ) {

                        const wrongDetails =
                            response.status === 401;


                        await Swal.fire({

                            icon:
                                "error",

                            title:
                                wrongDetails
                                    ? "Login failed"
                                    : "Unable to log in",

                            html: `

                                <div class="login-alert-message">


                                    <p>

                                        ${
                                            escapeLoginHtml(
                                                result.message ||
                                                "Invalid username or password."
                                            )
                                        }

                                    </p>

                                    <span>

                                        ${
                                            wrongDetails
                                                ? "Please check your login details and try again."
                                                : "This is not a problem with your password. Please try again later."
                                        }

                                    </span>

                                </div>

                            `,

                            confirmButtonText:
                                "Try again",

                            confirmButtonColor:
                                "#ff7a00",

                            customClass: {

                                popup:
                                    "login-popup"

                            }

                        });


                        return;

                    }


                    /* =====================================
                       SAVE USER
                    ===================================== */

                    localStorage.setItem(

                        "user",

                        JSON.stringify(
                            result.user
                        )

                    );


                    /* =====================================
                       SUCCESS POPUP
                    ===================================== */

                    const displayName =
                        result.user.fullname ||
                        result.user.username ||
                        "Administrator";


                    await Swal.fire({

                        title:
                            "Welcome back",

                        html: `

                            <div class="login-success-popup">

                                <div class="welcome-user-badge">


                                    ${escapeLoginHtml(
                                        displayName
                                    )}

                                </div>

                                <p>

                                    You have signed in to
                                    the Mafori FC Attendance Register.

                                </p>

                            </div>

                        `,

                        showConfirmButton:
                            false,

                        timer:
                            1700,

                        timerProgressBar:
                            true,

                        allowOutsideClick:
                            false,

                        allowEscapeKey:
                            false,

                        customClass: {

                            popup:
                                "login-popup"

                        }

                    });


                    /* =====================================
                       REDIRECT
                    ===================================== */

                    window.location.href =
                        "dashboard.html";

                }

                catch (err) {

                    console.error(
                        "Login error:",
                        err
                    );


                    await Swal.fire({

                        icon:
                            "error",

                        title:
                            "Connection error",

                        html: `

                            <div class="login-alert-message">


                                <p>

                                    Unable to connect to the server.

                                </p>

                                <span>

                                    Please check your connection
                                    and try again.

                                </span>

                            </div>

                        `,

                        confirmButtonText:
                            "OK",

                        confirmButtonColor:
                            "#ff7a00",

                        customClass: {

                            popup:
                                "login-popup"

                        }

                    });

                }

                finally {

                    if (loginButton) {

                        loginButton.disabled =
                            false;


                        loginButton.innerHTML =
                            originalButtonHTML;

                    }

                }

            }
        );

    }
);


/* =====================================
   ESCAPE HTML
===================================== */

function escapeLoginHtml(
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