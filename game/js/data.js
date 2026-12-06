'use strict';
// Coati Guri en la Selva — fan tribute.
// Evidence: Spanish demo installer "guri-demo_setup.exe"; title = "Coati
// Guri in the Jungle"; docs suggest children's educational jungle game.
// Original kid-friendly jungle explorer: collect, learn, reach the portal.
const DATA = {
  world: { w: 1800, h: 1200 },
  player: { speed: 180, radius: 13 },
  zones: [
    { name: 'El Claro del Río', sub: 'The River Clearing', color: '#7cb342', need: 8,
      items: ['mango','papaya','monkey'] },
    { name: 'La guarida del jaguar', sub: 'The Jaguar Den', color: '#6d4c41', need: 10,
      items: ['toucan','jaguar','anaconda'] },
    { name: 'El corazón de la selva', sub: 'The Jungle Heart', color: '#00838f', need: 12,
      items: ['condor','sloth','capuchin'] },
  ],
  // collectible kinds: fact cards for kids
  kinds: {
    fruit:  { name: 'Fruta',  color: '#ff7043', score: 10, fact: 'Los coatíes comen frutas, huevos e insectos. ¡A Guri le encantan los mangos!' },
    bird:   { name: 'Ave',    color: '#29b6f6', score: 15, fact: 'El tucán usa su pico grande para alcanzar frutas en las ramas altas.' },
    mammal: { name: 'Animal', color: '#ab47bc', score: 20, fact: 'El jaguar es el felino más grande de América. El coatí es su primo lejano.' },
    bug:    { name: 'Insecto',color: '#ffee58', score: 5,  fact: '¡Las mariposas monarca vuelan miles de kilómetros cada año!' },
  },
  hazards: { name: '¡Cuidado!', color: '#ef5350', slow: 0.5 },
};
if (typeof module !== 'undefined') module.exports = DATA;
