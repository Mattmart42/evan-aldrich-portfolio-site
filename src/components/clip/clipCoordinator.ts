import { audioEngine } from '@/audio/engine';

const CLIP_DUCK_AMBIENT = 0.85;
const CLIP_DUCK_AMBIENT_MS = 250;
const CLIP_DUCK_UI = 0.75;
const CLIP_DUCK_UI_MS = 200;
const CLIP_UNDUCK_MS = 300;

export type ClipController = {
  id: string;
  pause: () => void;
};

class ClipCoordinator {
  private activeClip: ClipController | null = null;
  private isDucking = false;

  public notifyPlay(controller: ClipController): void {
    if (this.activeClip && this.activeClip.id !== controller.id) {
      this.activeClip.pause();
    }
    this.activeClip = controller;

    if (!this.isDucking && audioEngine.getState().lifecycle === 'running') {
      this.isDucking = true;
      audioEngine.duck('ambient', CLIP_DUCK_AMBIENT, CLIP_DUCK_AMBIENT_MS);
      audioEngine.duck('ui', CLIP_DUCK_UI, CLIP_DUCK_UI_MS);
    }
  }

  public notifyInactive(clipId: string): void {
    if (this.activeClip?.id === clipId) {
      this.activeClip = null;
      if (this.isDucking) {
        this.isDucking = false;
        audioEngine.unduck('ambient', CLIP_UNDUCK_MS);
        audioEngine.unduck('ui', CLIP_UNDUCK_MS);
      }
    }
  }
}

export const clipCoordinator = new ClipCoordinator();
