# Query examples

All examples use fictional data. Generate URLs offline and execute only in authorized portals.

| Entity set | Select | Filter | Top |
|---|---|---|---|
| accounts | name,accountid | statecode eq 0 | 10 |
| contacts | fullname,contactid | fullname eq 'O''Brien' | 20 |

Power Pages Web API requires appropriate site settings and table permissions. Use the entity set name in the URL and logical column names in select/filter. A generated query does not grant access.

Official documentation: https://learn.microsoft.com/en-us/power-pages/configure/web-api-overview
