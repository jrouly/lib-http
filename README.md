# @jrouly.io/lib-http

Micro HTTP interceptor library in TypeScript.

## Installation

```shell
npm i @jrouly.io/lib-http
```

## Usage

### Generic HTTP server

```typescript
import {
    type Handler,
    type Interceptor,
    loggingInterceptor,
    runServer,
} from "@jrouly.io/lib-http";

const handler: Handler = async (req, res) => ...;
const interceptors: Interceptor[] = [loggingInterceptor];

runServer({
    handler,
    interceptors,
    port: 8080,
    hostname: "0.0.0.0",
});
```

#### Express middleware

```typescript
import {type Interceptor, adaptExpressMiddleware} from "@jrouly.io/lib-http";

const interceptor: Interceptor = adaptExpressMiddleware(...);
```

### Scaleway serverless function

```typescript
import {
  type FunctionHandler,
  startDebugScalewayServer,
} from "@jrouly.io/lib-http";

export const handler: FunctionHandler = async (event, context, callback) => {
  return {
    statusCode: 200,
    body: JSON.stringify(event, context),
    headers: {},
  };
};

// Requires @scaleway/serverless-functions dev dependency.
await startDebugScalewayServer(handler, import.meta.url);
```

## Building

Bump version in `package.json` before publishing.

```shell
npm pack # prepare package locally
npm publish # publish to npmjs
```
