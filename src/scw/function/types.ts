export type HttpMethod =
  "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS";

export interface FunctionRequestContext {
  readonly accountId: string;
  readonly resourceId: string;
  readonly stage: string;
  readonly requestId: string;
  readonly resourcePath: string;
  readonly authorizer?: Record<string, unknown>;
  readonly httpMethod: HttpMethod;
  readonly apiId: string;
}

export interface FunctionEvent {
  readonly resource: string;
  readonly path: string;
  readonly httpMethod: HttpMethod;
  readonly headers?: Record<string, unknown>;
  readonly queryStringParameters?: Record<string, string>;
  readonly stageVariables: Record<string, string>;
  readonly requestContext: FunctionRequestContext;
  readonly body: string;
  readonly isBase64Encoded?: boolean;

  // These fields appear to be deprecated and always null.
  //
  // readonly multiValueHeaders?: Record<string, string[]>;
  // readonly multiValueQueryStringParameters?: Record<string, string[]>;
  // readonly pathParameters: null;
}

export interface FunctionContext {
  readonly memoryLimitInMb: number;
  readonly functionName: string;
  readonly functionVersion: string;
}

export type FunctionCallback = (
  error: Error | undefined,
  result: unknown,
) => void;

export interface FunctionResponse {
  readonly statusCode?: number;
  readonly headers?: Record<string, unknown>;
  readonly body?: string;
  readonly isBase64Encoded?: boolean;
}

export type FunctionHandler = (
  event: FunctionEvent,
  context: FunctionContext,
  callback: FunctionCallback,
) => FunctionResponse | Promise<FunctionResponse>;
