# PowerPages DevTools

An independent open-source offline Dataverse Web API query builder for Microsoft Power Pages developers.

## Quick start

Install Node.js 18 or newer, clone this repository and run:

```sh
npm start
```

Open http://127.0.0.1:3000. No dependencies or API keys required. Run `npm test` to execute eight unit tests.

## Features

- Generate relative `/_api/` URLs with `$select`, `$filter` and `$top`.
- String, number, boolean, null and validated GUID comparison values.
- Escape apostrophes and encode query parameters.
- Copy generated URLs without executing requests.

Example: select `name,accountid` from `accounts`, filter `statecode eq 0`, and limit to 10 rows.

## Limitations

The UI supports one filter; the underlying library supports multiple AND conditions. Nested filters and expand are not yet supported. The query library supports ordering; the UI does not yet expose ordering controls. Verify queries against your schema and configure authorized Power Pages table permissions and Web API site settings separately. This is not an official Microsoft product.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Reproducible issues and focused pull requests are welcome. Do not submit confidential employer or customer data.

## License

[MIT](LICENSE).
