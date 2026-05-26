from django.urls import path

from .views import (

    get_records,
    upload_csv,
    review_record,
    get_audit_logs

)

urlpatterns=[

    path(
        'records/',
        get_records
    ),

    path(
        'upload/',
        upload_csv
    ),

    path(
        'review/<int:id>/',
        review_record
    ),

    path(
        'audit/',
        get_audit_logs
    ),

]