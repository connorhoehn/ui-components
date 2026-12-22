import type { JsonPatchOp } from '../../types/agents';

// ─── Minimal RFC 6902 JSON Patch applier ─────────────────────────────────────

function getAtPath(obj: unknown, parts: string[]): unknown {
  let cur: unknown = obj;
  for (const part of parts) {
    if (cur == null || typeof cur !== 'object') return undefined;
    cur = (cur as Record<string, unknown>)[part];
  }
  return cur;
}

function setAtPath(obj: unknown, parts: string[], value: unknown): unknown {
  if (parts.length === 0) return value;
  const root: Record<string, unknown> = Array.isArray(obj) ? [...(obj as unknown[])] as unknown as Record<string, unknown> : { ...(obj as Record<string, unknown>) };
  const key = parts[0];
  if (parts.length === 1) {
    root[key] = value;
  } else {
    root[key] = setAtPath((root as Record<string, unknown>)[key], parts.slice(1), value);
  }
  return root;
}

function removeAtPath(obj: unknown, parts: string[]): unknown {
  if (parts.length === 0) return undefined;
  const root: Record<string, unknown> = Array.isArray(obj) ? [...(obj as unknown[])] as unknown as Record<string, unknown> : { ...(obj as Record<string, unknown>) };
  if (parts.length === 1) {
    delete root[parts[0]];
  } else {
    root[parts[0]] = removeAtPath(root[parts[0]], parts.slice(1));
  }
  return root;
}

function parsePath(path: string): string[] {
  if (!path || path === '/') return [];
  return path.replace(/^\//, '').split('/').map((p) => p.replace(/~1/g, '/').replace(/~0/g, '~'));
}

export function applyJsonPatch(doc: unknown, ops: JsonPatchOp[]): unknown {
  let cur = doc;
  for (const op of ops) {
    try {
      const parts = parsePath(op.path);
      switch (op.op) {
        case 'add':
        case 'replace':
          cur = setAtPath(cur, parts, op.value);
          break;
        case 'remove':
          cur = removeAtPath(cur, parts);
          break;
        case 'copy': {
          const fromParts = parsePath(op.from ?? '');
          cur = setAtPath(cur, parts, getAtPath(cur, fromParts));
          break;
        }
        case 'move': {
          const fromParts = parsePath(op.from ?? '');
          const val = getAtPath(cur, fromParts);
          cur = removeAtPath(cur, fromParts);
          cur = setAtPath(cur, parts, val);
          break;
        }
        case 'test': {
          // RFC 6902 test: throw if value doesn't match — we just warn
          const actual = getAtPath(cur, parts);
          if (JSON.stringify(actual) !== JSON.stringify(op.value)) {
            console.warn('[useAgUiStream] JSON Patch test op failed at', op.path);
          }
          break;
        }
        default:
          console.warn('[useAgUiStream] Unsupported JSON Patch op:', op.op);
      }
    } catch (e) {
      console.warn('[useAgUiStream] JSON Patch op error:', op, e);
    }
  }
  return cur;
}
