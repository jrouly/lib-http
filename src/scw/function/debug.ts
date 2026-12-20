import { pathToFileURL } from "url";
import type { FunctionHandler } from "./types.ts";

/**
 * Start the Scaleway debug Function server when invoked locally. Will execute when testing locally,
 * but not when the function is launched.
 *
 * @param handler function implementation
 * @param callsite {import.meta.url}
 */
export const startDebugScalewayServer = async (
  handler: FunctionHandler,
  callsite: string,
) => {
  // Only launch when the handler file is directly invoked.
  if (callsite === pathToFileURL(process.argv[1] ?? "").href) {
    // Only import dev dependency when testing locally.
    const { serveHandler } = await import("@scaleway/serverless-functions");
    // @ts-expect-error javascript nullables as typescript optionals
    serveHandler(handler, 8080);
  }
};
