"""Views for API.

Endpoints the approved API spec declares without naming a component that owns them.

Every view is a stub returning a placeholder. The shape comes from the approved
API spec; the behaviour does not exist yet.
"""

from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import extend_schema
from rest_framework.decorators import api_view
from rest_framework.request import Request
from rest_framework.response import Response

from app.serializers import ErrorOut, SignupIn, SignupOut
from app.stubs import not_implemented


@extend_schema(
    methods=["POST"],
    operation_id="post_auth_signup",
    request=SignupIn,
    responses={
        201: SignupOut,
        400: ErrorOut,
        409: ErrorOut,
    },
)
@api_view(["POST"])
def auth_signup(request: Request) -> Response:
    """POST: Create an organiser account with email and password; rejects duplicates and weak/invalid input."""
    return Response(not_implemented(request, "/auth/signup"))


@extend_schema(
    methods=["POST"],
    operation_id="post_auth_login",
    request=OpenApiTypes.OBJECT,
    responses=OpenApiTypes.OBJECT,
)
@api_view(["POST"])
def auth_login(request: Request) -> Response:
    """POST: Authenticate and return an opaque session token in the body."""
    return Response(not_implemented(request, "/auth/login"))


@extend_schema(
    methods=["POST"],
    operation_id="post_auth_logout",
    request=OpenApiTypes.OBJECT,
    responses=OpenApiTypes.OBJECT,
)
@api_view(["POST"])
def auth_logout(request: Request) -> Response:
    """POST: Revoke the current session token server-side."""
    return Response(not_implemented(request, "/auth/logout"))


@extend_schema(methods=["GET"], operation_id="get_events", responses=OpenApiTypes.OBJECT)
@extend_schema(
    methods=["POST"],
    operation_id="post_events",
    request=OpenApiTypes.OBJECT,
    responses=OpenApiTypes.OBJECT,
)
@api_view(["GET", "POST"])
def events(request: Request) -> Response:
    """GET: List only the signed-in organiser's events with live RSVP count. POST: Create an event owned by the caller and generate its public token."""
    return Response(not_implemented(request, "/events"))


@extend_schema(methods=["GET"], operation_id="get_events_by_id", responses=OpenApiTypes.OBJECT)
@extend_schema(
    methods=["PATCH"],
    operation_id="patch_events_by_id",
    request=OpenApiTypes.OBJECT,
    responses=OpenApiTypes.OBJECT,
)
@extend_schema(
    methods=["DELETE"], operation_id="delete_events_by_id", responses=OpenApiTypes.OBJECT
)
@api_view(["GET", "PATCH", "DELETE"])
def events_by_id(request: Request, id: str) -> Response:
    """GET: Retrieve one owned event with its guest list and live count. PATCH: Edit an owned event's name, date, place or max guests; lowering capacity keeps existing RSVPs. DELETE: Cancel/delete an owned event, disabling its public link and removing its guest list."""
    return Response(not_implemented(request, "/events/{id}"))


@extend_schema(
    methods=["GET"], operation_id="get_public_events_by_public_token", responses=OpenApiTypes.OBJECT
)
@api_view(["GET"])
def public_events_by_public_token(request: Request, public_token: str) -> Response:
    """GET: Public event summary for the RSVP page; indicates if closed or full."""
    return Response(not_implemented(request, "/public/events/{public_token}"))


@extend_schema(
    methods=["POST"],
    operation_id="post_public_events_by_public_token_rsvps",
    request=OpenApiTypes.OBJECT,
    responses=OpenApiTypes.OBJECT,
)
@api_view(["POST"])
def public_events_by_public_token_rsvps(request: Request, public_token: str) -> Response:
    """POST: Record a guest RSVP; enforces capacity and one-per-email, then triggers a confirmation email."""
    return Response(not_implemented(request, "/public/events/{public_token}/rsvps"))
