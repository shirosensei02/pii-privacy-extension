import { sanitizeText } from "./redactEngine";

export async function sanitizeStream(reader: ReadableStreamDefaultReader<Uint8Array>): Promise<ReadableStream> {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  return new ReadableStream({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) {
        controller.close();
        return;
      }
      const chunk = decoder.decode(value);
      const sanitized = sanitizeText(chunk);
      controller.enqueue(encoder.encode(sanitized));
    }
  });
}
