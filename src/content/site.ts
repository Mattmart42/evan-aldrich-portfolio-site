import portraitPlaceholder from '@/assets/images/portrait-placeholder.svg';

export type ImageRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type YouTubeClipSource = {
  type: 'youtube';
  videoId: string;
  start?: number;
};

// Discriminated union so other source types (self-hosted file, HLS) can be added later
// without touching any section.
export type ClipSource = YouTubeClipSource;

export type Clip = {
  id: string;
  title: string;
  role?: string;
  year?: number;
  description?: string;
  source: ClipSource;
  poster?: ImageRef;
};

export type AwardResult = 'win' | 'nominee' | 'honor';

export type Award = {
  id: string;
  title: string;
  project?: string;
  org?: string;
  year: number;
  result?: AwardResult;
  url?: string;
};

export type SiteContent = {
  person: {
    name: string;
    tagline: string;
    photo: ImageRef;
  };
  bio: string[];
  clips: Clip[];
  awards: Award[];
  contact: {
    email: string;
    links: { label: string; url: string }[];
    note?: string;
  };
};

export type SiteLabels = {
  skipToContent: string;
  navAriaLabel: string;
  sections: {
    hero: string;
    reel: string;
    bio: string;
    awards: string;
    contact: string;
  };
  clipPlayPrefix: string;
  awardResults: Record<AwardResult, string>;
  footerNote: string;
  audio: {
    muteLabel: string;
    unmuteLabel: string;
    soundOnText: string;
    soundOffText: string;
    enterGateTitle: string;
    enterGateDescription: string;
    enterWithSound: string;
    enterSilently: string;
  };
  taskbar: {
    startLabel: string;
    bannerSuffix: string;
    ariaLabel: string;
    startMenuLabel: string;
    openWindowsLabel: string;
    clockLabel: string;
  };
  desktop: {
    iconsLabel: string;
  };
  window: {
    minimizeLabel: string;
    maximizeLabel: string;
    restoreLabel: string;
    closeLabel: string;
    okLabel: string;
    placeholderBody: string;
    statusReady: string;
  };
  mediaPlayer: {
    windowTitle: string;
    menuItems: string[];
    statusReady: string;
    controlsLabel: string;
    playLabel: string;
    stopLabel: string;
    previousLabel: string;
    nextLabel: string;
    muteLabel: string;
    seekLabel: string;
    volumeLabel: string;
  };
  paint: {
    windowTitle: string;
    menuItems: string[];
    toolsLabel: string;
    paletteLabel: string;
    statusHelp: string;
    toolNames: string[];
  };
};

export type DesktopIconKind =
  | 'computer'
  | 'disc'
  | 'folder'
  | 'notepad'
  | 'trophy'
  | 'paint'
  | 'mail'
  | 'recycle';

export type DesktopShortcut = {
  id: string;
  label: string;
  icon: DesktopIconKind;
};

export const siteLabels: SiteLabels = {
  skipToContent: 'Skip to content',
  navAriaLabel: 'Primary navigation',
  sections: {
    hero: 'Overview',
    reel: 'Selected Work',
    bio: 'About',
    awards: 'Awards & Honors',
    contact: 'Contact',
  },
  clipPlayPrefix: 'Play',
  awardResults: {
    win: 'Winner',
    nominee: 'Nominee',
    honor: 'Honor',
  },
  footerNote: 'Portfolio skeleton — replace placeholder content in src/content/site.ts.',
  audio: {
    muteLabel: 'Mute sound',
    unmuteLabel: 'Unmute sound',
    soundOnText: 'Sound: On',
    soundOffText: 'Sound: Off',
    enterGateTitle: 'Audio experience',
    enterGateDescription: 'This site includes optional sound. Choose how you would like to enter.',
    enterWithSound: 'Enter with sound',
    enterSilently: 'Enter silently',
  },
  taskbar: {
    startLabel: 'Start',
    bannerSuffix: '95',
    ariaLabel: 'Desktop taskbar',
    startMenuLabel: 'Start menu',
    openWindowsLabel: 'Open windows',
    clockLabel: 'Current time',
  },
  desktop: {
    iconsLabel: 'Desktop icons',
  },
  window: {
    minimizeLabel: 'Minimize',
    maximizeLabel: 'Maximize',
    restoreLabel: 'Restore',
    closeLabel: 'Close',
    okLabel: 'OK',
    placeholderBody: 'This window is ready for portfolio content.',
    statusReady: 'Ready',
  },
  mediaPlayer: {
    windowTitle: 'Windows Media Player',
    menuItems: ['File', 'View', 'Play', 'Tools', 'Help'],
    statusReady: 'Ready',
    controlsLabel: 'Media playback controls',
    playLabel: 'Play',
    stopLabel: 'Stop',
    previousLabel: 'Previous',
    nextLabel: 'Next',
    muteLabel: 'Mute',
    seekLabel: 'Seek bar',
    volumeLabel: 'Volume',
  },
  paint: {
    windowTitle: 'untitled - Paint',
    menuItems: ['File', 'Edit', 'View', 'Image', 'Options', 'Help'],
    toolsLabel: 'Paint tools',
    paletteLabel: 'Color palette',
    statusHelp: 'For Help, click Help Topics on the Help Menu.',
    toolNames: [
      'Free-Form Select',
      'Select',
      'Eraser',
      'Fill With Color',
      'Pick Color',
      'Magnifier',
      'Pencil',
      'Brush',
      'Airbrush',
      'Text',
      'Line',
      'Curve',
      'Rectangle',
      'Polygon',
      'Ellipse',
      'Rounded Rectangle',
    ],
  },
};

export const desktopShortcuts: DesktopShortcut[] = [
  { id: 'my-computer', label: 'My Computer', icon: 'computer' },
  { id: 'reel', label: 'Reel', icon: 'disc' },
  { id: 'projects', label: 'Projects', icon: 'folder' },
  { id: 'bio', label: 'Bio.txt', icon: 'notepad' },
  { id: 'awards', label: 'Awards', icon: 'trophy' },
  { id: 'paint', label: 'Paint', icon: 'paint' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
  { id: 'recycle-bin', label: 'Recycle Bin', icon: 'recycle' },
];

export const siteContent: SiteContent = {
  person: {
    name: 'Placeholder Name',
    tagline: 'Sound Designer & Re-Recording Mixer — Film, Animation, and Interactive Media',
    photo: {
      src: portraitPlaceholder,
      alt: 'Portrait placeholder for Placeholder Name',
      width: 600,
      height: 750,
    },
  },
  bio: [
    'Placeholder Name is a sound designer and audio engineer working across narrative film, animation, and interactive installations. This is placeholder biography copy to establish reading measure, line height, and section rhythm.',
    'Based in Placeholder City, their work focuses on bespoke foley recording, spatial mixing, and electro-acoustic scoring. Replace these paragraphs in src/content/site.ts when real copy is ready.',
  ],
  clips: [
    {
      id: 'clip-01',
      title: 'Placeholder Film Reel I',
      role: 'Supervising Sound Editor & Mixer',
      year: 2025,
      description: 'Placeholder description for a narrative short featuring exterior ambience and foley.',
      // Public YouTube API demo ID used as placeholder
      source: { type: 'youtube', videoId: 'M7lc1UVf-VE' },
    },
    {
      id: 'clip-02',
      title: 'Placeholder Animation Study',
      role: 'Sound Designer',
      year: 2024,
      description: 'Placeholder description for an animated sequence starting at a cued timestamp.',
      // Public Blender Foundation demo ID used as placeholder
      source: { type: 'youtube', videoId: 'aqz-KE-bpKQ', start: 15 },
    },
    {
      id: 'clip-03',
      title: 'Placeholder Installation Excerpt',
      role: 'Spatial Audio Engineer',
      year: 2023,
      description: 'Placeholder description for a multi-channel gallery sound piece.',
      // Public Blender Foundation demo ID used as placeholder
      source: { type: 'youtube', videoId: 'YE7VzlLtp-4' },
    },
  ],
  awards: [
    {
      id: 'award-01',
      title: 'Best Sound Design — Short Film',
      project: 'Placeholder Film Reel I',
      org: 'Placeholder Film Festival',
      year: 2025,
      result: 'win',
      url: 'https://example.com/awards/festival-2025',
    },
    {
      id: 'award-02',
      title: 'Outstanding Achievement in Sound Editing',
      project: 'Placeholder Animation Study',
      org: 'Placeholder Audio Guild',
      year: 2024,
      result: 'nominee',
      url: 'https://example.com/awards/guild-2024',
    },
    {
      id: 'award-03',
      title: 'Jury Citation for Sonic Architecture',
      project: 'Placeholder Installation Excerpt',
      org: 'Placeholder Sound Biennale',
      year: 2023,
      result: 'honor',
    },
    {
      id: 'award-04',
      title: 'Official Selection — Sound Showcase',
      project: 'Placeholder Documentary',
      org: 'Placeholder Media Arts',
      year: 2022,
    },
  ],
  contact: {
    email: 'hello@example.com',
    note: 'Available for select film, animation, and installation commissions.',
    links: [
      { label: 'IMDb', url: 'https://example.com/imdb' },
      { label: 'Vimeo', url: 'https://example.com/vimeo' },
      { label: 'LinkedIn', url: 'https://example.com/linkedin' },
    ],
  },
};
