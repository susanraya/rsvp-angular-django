"""Error codes the API's endpoints return, one constant per error.

Each constant pairs the HTTP status the endpoint responds with and a short,
user-facing message. Views reference these constants instead of inlining
status codes and strings, so every endpoint describes its own errors the
same way.
"""

EMAIL_ALREADY_REGISTERED = {
    "code": "email_already_registered",
    "status": 409,
    "message": "An account with this email is already registered.",
}

INVALID_EMAIL = {
    "code": "invalid_email",
    "status": 400,
    "message": "Enter a valid email address.",
}

WEAK_PASSWORD = {
    "code": "weak_password",
    "status": 400,
    "message": "Password does not meet the required strength.",
}
