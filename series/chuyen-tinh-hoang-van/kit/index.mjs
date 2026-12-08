// Core kit. Episode-specific sets and props live in assets/ and are imported by file.
// Each family home lives in places/ and is imported as a namespace (`import * as nhaHoang ...`);
// the bedrooms keep their short names here because nearly every episode uses them.
export * from './stage.mjs';
export * from './props.mjs';
export * from './cast.mjs';
export * from './sets.mjs';
export * from './timeline.mjs';
export { hoangRoom, HROOM, mirrorRoom, MIRROR } from './places/nha-hoang.mjs';
export { vanRoom, VBED } from './places/nha-van.mjs';
