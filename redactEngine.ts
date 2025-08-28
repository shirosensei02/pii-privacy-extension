// Simple regex rules
const rules: RegExp[] = [
    /\b\d{16}\b/g, // credit card (simplified)
    /\b\d{3}-\d{2}-\d{4}\b/g, // SSN (US)
    /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, // email
    /\b\d{8}\b/g // phone (simplified, SG style)
  ];
  
  export function sanitizeText(input: string): string {
    let sanitized = input;
    for (const r of rules) {
      sanitized = sanitized.replace(r, "[REDACTED]");
    }
  
    // Placeholder for ONNX Runtime Web NER
    // TODO: integrate ORT inference for entities
    return sanitized;
  }
  