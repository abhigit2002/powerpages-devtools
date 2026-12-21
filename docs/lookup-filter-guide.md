# Lookup filters in Power Pages

For a single-valued lookup such as parentaccountid, Dataverse commonly exposes a lookup property named `_parentaccountid_value`. Verify the property against your table metadata before use.

Example with a fictional GUID:

```http
GET /_api/contacts?$select=fullname,contactid&$filter=_parentcustomerid_value eq 11111111-2222-4333-8444-555555555555
```

GUID literals are not quoted like strings. The current query builder does not yet support GUID literals; track implementation in issue #1. The example is illustrative and has not been executed against a live portal.

For troubleshooting, check the entity set name, enabled Web API site settings, allowed fields, table permissions, and the authenticated user's web roles. Never weaken permissions to make a query work.

Reference: https://learn.microsoft.com/en-us/power-pages/configure/web-api-overview
