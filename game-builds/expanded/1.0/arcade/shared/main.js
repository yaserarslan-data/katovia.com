import {Arcade} from './runtime.js';
import {definitions} from '../definitions.js';
import {billiards,miniGolf,bowling,hockey} from './table-games.js';
import {carLaunch,laneEscape,mountainClimb,cargoMaster} from './driving-games.js';
import {curveShot,penaltySave,bumperGoal} from './field-games.js';
import {birdPhotographer} from './photo-game.js';
const factories={'billiards':billiards,'mini-golf':miniGolf,'bowling-arena':bowling,'ice-hockey':hockey,'car-launch':carLaunch,'lane-escape':laneEscape,'mountain-climb':mountainClimb,'cargo-master':cargoMaster,'curve-shot':curveShot,'penalty-save':penaltySave,'bumper-goal':bumperGoal,'bird-photographer':birdPhotographer};
const id=document.documentElement.dataset.arcade,definition=definitions.find(g=>g.id===id);
new Arcade({...definition,legacy:definition.legacy||({'mini-golf':'katoviaGolfBest','lane-escape':'seritKacisiBest'}[id]),create:factories[id]});
