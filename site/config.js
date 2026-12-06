// Coordonnées de réservation directe: modifiez ici (utilisées par le formulaire de réservation, le pied de page et le bouton WhatsApp).
window.SITE={whatsapp:'212771739523',email:'bakkaliomar26@gmail.com',phone:'+212 7 71 73 95 23',static:true};
// Mode statique (sans serveur): les chambres viennent de /data/rooms.json. Mettre static:false pour utiliser l'API Node.js.
window.getRooms=async()=>{const S=window.SITE||{};if(!S.static){try{const r=await fetch('/api/rooms');if(r.ok)return await r.json()}catch{}}const r=await fetch('/data/rooms.json');if(!r.ok)throw Error('rooms');return r.json()};
