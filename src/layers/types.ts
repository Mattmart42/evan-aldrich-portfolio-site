export type StagePointer = {
  x: number;
  y: number;
};

export type StageFrame = {
  time: number;
  dt: number;
  scrollProgress: number;
  pointer: StagePointer;
  audioLevel: number;
  spectrum: Uint8Array;
};

export type StageInitContext = {
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
  dpr: number;
};

export type StageScene = {
  id: string;
  init: (ctx: StageInitContext) => void;
  resize?: (width: number, height: number, dpr: number) => void;
  update: (frame: StageFrame) => void;
  dispose: () => void;
};
