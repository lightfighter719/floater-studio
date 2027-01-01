export type FloaterCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
export type FloaterAction = 'popup' | 'link' | 'callback';
export type FloaterShadow = 'classic' | 'elevated' | 'crisp' | 'none' | (string & {});
export type FloaterIdleAnimation = 'none' | 'float' | 'pulse';
export type FloaterEvent = 'open' | 'close' | 'click' | 'dragstart' | 'drag' | 'dragend' | 'longpress' | 'destroy';

export interface FloaterOptions {
  id?: string;
  url?: string;
  action?: FloaterAction;
  newTab?: boolean;
  onClick?: ((instance: FloaterInstance) => void) | null;
  image?: string;
  imageFit?: string;
  icon?: string;
  text?: string;
  textColor?: string;
  textSize?: number;
  backgroundColor?: string;
  hoverColor?: string;
  size?: number;
  radius?: number | string;
  shadow?: FloaterShadow;
  borderWidth?: number;
  borderColor?: string;
  corner?: FloaterCorner;
  offsetX?: number;
  offsetY?: number;
  zIndex?: number;
  tooltip?: string;
  tooltipBg?: string;
  tooltipColor?: string;
  tooltipOpacity?: number;
  draggable?: boolean;
  clampViewport?: boolean;
  longPress?: boolean;
  longPressMs?: number;
  vibrate?: boolean;
  idleAnimation?: FloaterIdleAnimation;
  popupMaxWidth?: number;
  popupHeight?: number;
  popupRadius?: number;
  popupPadding?: number;
  popupBg?: string;
  closeBg?: string;
  iframeTitle?: string;
  backdrop?: boolean;
  closeOnEscape?: boolean;
  mount?: HTMLElement | null;
}

export interface FloaterInstance {
  readonly id: string;
  readonly element: HTMLDivElement;
  readonly popupElement: HTMLDivElement;
  open(): void;
  close(): void;
  toggle(): void;
  rumble(): void;
  showTooltip(): void;
  hideTooltip(): void;
  setTooltip(text: string): void;
  setUrl(url: string): void;
  setPosition(x: number, y: number): void;
  resetPosition(): void;
  update(partial: Partial<FloaterOptions>): void;
  on(event: FloaterEvent, handler: (detail: Record<string, unknown>) => void): FloaterInstance;
  off(event: FloaterEvent, handler: (detail: Record<string, unknown>) => void): FloaterInstance;
  destroy(): void;
}

export interface FloaterAPI {
  readonly version: string;
  create(options?: FloaterOptions): FloaterInstance;
  get(id: string): FloaterInstance | undefined;
  list(): FloaterInstance[];
  destroy(id: string): void;
  destroyAll(): void;
}

declare const Floater: FloaterAPI;
export const createFloater: FloaterAPI['create'];
export default Floater;

declare global {
  interface Window {
    Floater: FloaterAPI;
    createFloater: FloaterAPI['create'];
  }
}
