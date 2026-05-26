import pandas as pd

from rest_framework.response import Response
from rest_framework.decorators import api_view

from .models import (
    EmissionRecord,
    AuditLog
)

from .serializers import (
    EmissionRecordSerializer
)


@api_view(['GET'])
def get_records(request):

    records = EmissionRecord.objects.all()

    serializer = EmissionRecordSerializer(
        records,
        many=True
    )

    return Response(serializer.data)


@api_view(['POST'])
def upload_csv(request):

    file=request.FILES['file']

    source=request.data['source']

    df=pd.read_csv(file)

    for _,row in df.iterrows():

        status="Pending"

        if source=="SAP":

            quantity=float(row['quantity'])

            if quantity<=0:

                status="Suspicious"

            EmissionRecord.objects.create(

                source="SAP",

                activity_type=str(
                    row['material']
                ),

                quantity=quantity,

                unit=str(
                    row['unit']
                ),

                scope="Scope1",

                review_status=status

            )

        elif source=="UTILITY":

            quantity=float(
                row['usage_kwh']
            )

            if quantity<=0:

                status="Suspicious"

            EmissionRecord.objects.create(

                source="UTILITY",

                activity_type="Electricity",

                quantity=quantity,

                unit="kWh",

                scope="Scope2",

                review_status=status

            )

        elif source=="TRAVEL":

            EmissionRecord.objects.create(

                source="TRAVEL",

                activity_type=str(
                    row['category']
                ),

                quantity=1,

                unit="trip",

                scope="Scope3",

                review_status="Pending"

            )

    return Response({

        "message":"Upload successful"

    })


@api_view(['POST'])
def review_record(request,id):

    record=EmissionRecord.objects.get(
        id=id
    )

    action=request.data['action']

    record.review_status=action

    record.save()

    AuditLog.objects.create(

        record=record,

        action=action

    )

    return Response({

        "message":"Status Updated"

    })


@api_view(['GET'])
def get_audit_logs(request):

    logs=AuditLog.objects.all().order_by(
        '-timestamp'
    )

    data=[]

    for log in logs:

        data.append({

            "record":
            log.record.activity_type,

            "action":
            log.action,

            "timestamp":
            log.timestamp

        })

    return Response(data)