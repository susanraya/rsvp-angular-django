"""DRF serializers, one per model. The architecture declared no data model yet."""

from rest_framework import serializers


class ErrorOut(serializers.Serializer):
    """The shape of every error response body."""

    code = serializers.CharField()
    message = serializers.CharField()


class SignupIn(serializers.Serializer):
    """Request body of POST /auth/signup."""

    email = serializers.EmailField()
    password = serializers.CharField(trim_whitespace=False)


class SignupOut(serializers.Serializer):
    """Response body of POST /auth/signup: the created organiser account."""

    id = serializers.CharField()
    email = serializers.EmailField()
    created_at = serializers.DateTimeField()
