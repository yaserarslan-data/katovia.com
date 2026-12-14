// Minimal same-origin bridge; no network, identifiers or game-save changes.
export function emitPlayer(game,kind,metric){
 const detail={type:'katovia-player',game,kind,id:crypto.randomUUID(),...(metric?{metric}:{})};
 if(parent!==window)parent.postMessage(detail,location.origin);
}
