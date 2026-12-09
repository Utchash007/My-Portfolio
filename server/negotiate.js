import Negotiator from 'negotiator';

// Use the same charset-bearing representations that the handler actually emits.
// HTML is the server preference for wildcard requests; explicit client preferences,
// quality values, exclusions and media-type parameters are handled by Negotiator.
export function representation(accept) {
  const type = new Negotiator({ headers: { accept } }).mediaType([
    'text/html; charset=utf-8',
    'text/markdown; charset=utf-8',
  ]);
  return type ? (type.startsWith('text/markdown') ? 'markdown' : 'html') : null;
}
