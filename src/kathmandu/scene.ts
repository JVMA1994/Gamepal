// Shared types for the Kathmandu renderer and its feature modules
// (renderTraffic, renderPeople, renderSkate, renderDash). cityRenderer builds
// one Scene and passes it to each module; each frame it passes a Frame.
import type { ExpoWebGLRenderingContext as GL } from 'expo-gl';
import type { Look } from '../character/catalog';
import type { Runner } from '../games/run/engine';
import type { Rider } from '../games/skate/engine';
import type { StreetContact } from '../games/streetContact';
import type { Vehicle } from '../lounge/rentals';
import type { Point } from './hill';

export type Player = Point & {
  skate?: Rider;
  race?: Runner;
  emote?: string;
  yaw: number;
  stride: number;
  travel: number;
  deck?: boolean;
  bike?: Vehicle;
};
export type Camera = Point & { y: number; angle: number; tilt: number; orbitStupa?: boolean };
export type Part = {
  buffer: ReturnType<GL['createBuffer']>;
  count: number;
  elements?: ReturnType<GL['createBuffer']>;
};
export type Uniforms = Record<string, ReturnType<GL['getUniformLocation']>>;
export type Draw = (
  part: Part,
  x: number,
  y: number,
  z: number,
  size?: number,
  yaw?: number,
  stride?: number,
  tracked?: boolean,
) => void;

export type Scene = {
  gl: GL;
  u: Uniforms;
  look: Look;
  draw: Draw;
  upload: (data: Float32Array) => Part;
  bikeMesh: (kind: Vehicle) => Part;
  trim: (motor: boolean, x: number, y: number, z: number, size: number, yaw: number) => void;
  contact: StreetContact;
  cast: { player: Part; people: Part[]; locals: Part[]; residents: Part[]; pilgrims: Part[] };
};

export type Frame = {
  cam: Camera;
  p: Player;
  time: number;
  playerY: number;
  nearMarg: boolean;
  /** True when (x, z) is in front of the camera, allowing `pad` metres behind it. */
  facing: (x: number, z: number, pad: number) => boolean;
};
