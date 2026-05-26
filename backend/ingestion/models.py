from django.db import models


class Tenant(models.Model):

    company_name = models.CharField(
        max_length=255
    )

    def __str__(self):
        return self.company_name


class DataSource(models.Model):

    SOURCE_CHOICES = [
        ('SAP', 'SAP'),
        ('UTILITY', 'UTILITY'),
        ('TRAVEL', 'TRAVEL')
    ]

    tenant = models.ForeignKey(
        Tenant,
        on_delete=models.CASCADE
    )

    source_type = models.CharField(
        max_length=50,
        choices=SOURCE_CHOICES
    )

    uploaded_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.source_type}"


class RawRecord(models.Model):

    datasource = models.ForeignKey(
        DataSource,
        on_delete=models.CASCADE
    )

    raw_json = models.JSONField()

    status = models.CharField(
        max_length=50,
        default='Pending'
    )

    def __str__(self):
        return f"RawRecord {self.id}"


class EmissionRecord(models.Model):

    source = models.CharField(
        max_length=50
    )

    activity_type = models.CharField(
        max_length=100
    )

    quantity = models.FloatField()

    unit = models.CharField(
        max_length=50
    )

    scope = models.CharField(
        max_length=20
    )

    review_status = models.CharField(
        max_length=50,
        default='Pending'
    )

    def __str__(self):
        return f"{self.source} - {self.activity_type}"


class AuditLog(models.Model):

    record = models.ForeignKey(
        EmissionRecord,
        on_delete=models.CASCADE
    )

    action = models.CharField(
        max_length=100
    )

    timestamp = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.action} - {self.timestamp}"