
export enum AppMode {
  EDITOR = 'EDITOR',
  PROMPTER = 'PROMPTER'
}

export enum FlipMode {
  NONE = 'NONE',
  HORIZONTAL = 'HORIZONTAL',
  VERTICAL = 'VERTICAL',
  BOTH = 'BOTH'
}

export interface PrompterSettings {
  fontSize: number;
  scrollSpeed: number;
  isScrolling: boolean;
  flipMode: FlipMode;
  marginWidth: number;
  lineHeight: number;
  textAlign: 'left' | 'center' | 'right';
  showGuide: boolean;
  backgroundColor: string;
  textColor: string;
}

export const DEFAULT_SETTINGS: PrompterSettings = {
  fontSize: 48,
  scrollSpeed: 2,
  isScrolling: false,
  flipMode: FlipMode.NONE,
  marginWidth: 5,
  lineHeight: 1.5,
  textAlign: 'left',
  showGuide: true,
  backgroundColor: '#000000',
  textColor: '#ffffff'
};
