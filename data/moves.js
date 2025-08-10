import scratch from './moves/scratch.js';
import ember from './moves/ember.js';
import flamethrower from './moves/flamethrower.js';
import water_gun from './moves/water_gun.js';
import surf from './moves/surf.js';
import vine_whip from './moves/vine_whip.js';
import razor_leaf from './moves/razor_leaf.js';

const moves = {
    [scratch.id]: scratch,
    [ember.id]: ember,
    [flamethrower.id]: flamethrower,
    [water_gun.id]: water_gun,
    [surf.id]: surf,
    [vine_whip.id]: vine_whip,
    [razor_leaf.id]: razor_leaf,
};

export default moves;
