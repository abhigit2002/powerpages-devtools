# PowerPages DevTools

An independent open-source offline Dataverse Web API query builder for Microsoft Power Pages developers.

## Quick start

Install Node.js 18 or newer, clone this repository and run:

```sh
npm start
```

Open http://127.0.0.1:3000. No dependencies or API keys required. Run `npm test` to execute the unit tests.

## Features

- Generate relative `/_api/` URLs with `$select`, `$filter`, `$orderby` and `$top`.
- String, number, boolean, null and validated GUID comparison values.
- Escape apostrophes and encode query parameters.
- Copy generated URLs without executing requests.

Example: select `name,accountid` from `accounts`, filter `statecode eq 0`, and limit to 10 rows.

## Limitations

The UI supports multiple AND filters and one sorting field. The library supports multiple sorting fields. Nested filters and expand are not yet supported. Verify queries against your schema and configure authorized Power Pages table permissions and Web API site settings separately. This is not an official Microsoft product.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Reproducible issues and focused pull requests are welcome. Do not submit confidential employer or customer data.

## License

[MIT](LICENSE).

## Library usage (local checkout)

```js
import { buildQuery } from './src/query.js';
const url = buildQuery({table: 'contacts', filters: [{field: 'statecode', operator: 'eq', value: 0}], orderBy: [{field: 'fullname'}], top: 10});
```

Version 0.2.0 is being prepared for packaging. It is not yet published to npm. Run `npm run pack:check` to inspect package contents.
