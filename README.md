# @jrouly.io/lib-http

Micro HTTP interceptor library in TypeScript.

## Installation

```shell
npm i @jrouly.io/lib-http
```

## Usage

```typescript
const handler: Handler = async (req, res) => ...;

const interceptors: Interceptor[] = [loggingInterceptor];

runServer({
    handler,
    interceptors,
    port: 8080,
    hostname: "0.0.0.0",
});
```

## Building

Bump version in `package.json` before publishing.

```shell
npm run pack # prepare package locally
npm run publish # publish to npmjs
```
