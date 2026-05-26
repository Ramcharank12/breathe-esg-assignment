from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import *

admin.site.register(Tenant)
admin.site.register(DataSource)
admin.site.register(RawRecord)
admin.site.register(EmissionRecord)
admin.site.register(AuditLog)