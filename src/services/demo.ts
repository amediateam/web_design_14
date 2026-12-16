// TODO: inferred from build — no original API contract is verified.
// Local-only state; no network calls, no user data collected.
export type DemoInterest='Brand'|'Creator';
export function createDemoPreview(interest:DemoInterest){return {interest,status:'local-preview' as const,message:'Preview created locally. Nothing was submitted.'};}
