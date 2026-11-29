export interface Demo {
  title: string;
  file?: string;
  still?: string;
  portrait?: boolean;
}

export interface Workflow {
  id: string;
  title: string;
  platform: string;
  status: 'Available' | 'In Development';
  summary: string;
  details: string[];
  demos: Demo[];
}

export const workflows: Workflow[] = [
  {
    id: 'shelf',
    title: 'Universal Drop Shelf',
    platform: 'macOS',
    status: 'In Development',
    summary: 'Collect files from Finder, preview them, then send the batch to the destinations you choose.',
    details: [
      'Drop at the notch on supported Mac displays, use the menu bar, or open Shelf Home. Set an expiry or stage clipboard text, images, and links.',
      'Send to supported clouds, paired devices, project folders, or Universal Sync. Review preflight and delivery status, and retry eligible failures.',
    ],
    demos: [
      { title: 'Shelf Home', still: 'shelf-home' },
      { title: 'Notch Drop Off', file: 'shelf-notch-drop', still: 'shelf-notch-drop' },
      { title: 'File preview', file: 'shelf-file-preview', still: 'shelf-file-preview' },
      { title: 'Menu bar quick access', file: 'shelf-menu-bar', still: 'shelf-menu-bar' },
      { title: 'Batch delivery', file: 'shelf-batch-send' },
    ],
  },
  {
    id: 'phone-hub',
    title: 'Phone Hub',
    platform: 'macOS + Android',
    status: 'In Development',
    summary: 'Keep notifications, media controls, and shared files from your paired Android phone in reach on your Mac.',
    details: [
      'Check device status, control supported media sessions, ring the phone, toggle the flashlight, and share clipboard text.',
      'Import recent photos or open permitted files. Screen sharing requires Android consent. Sentinel Mode stops sharing and requires phone release plus Mac owner authentication to reopen Phone Hub.',
      'Bluetooth call audio, SMS distribution, and system virtual-camera readiness have separate acceptance or policy gates.',
    ],
    demos: [
      { title: 'Connect and open Phone Hub', file: 'phone-hub-connect', still: 'phone-hub-connected-overview' },
      { title: 'Notifications', file: 'phone-hub-notifications' },
      { title: 'Incoming call display', file: 'phone-hub-incoming-call', still: 'phone-hub-call-overview' },
      { title: 'Camera Studio preview', file: 'phone-hub-camera-studio', still: 'phone-hub-camera-studio' },
      { title: 'Media Player', file: 'phone-hub-media-player', still: 'phone-hub-playback-current' },
      { title: 'Quick Actions', file: 'phone-hub-quick-actions' },
      { title: 'Sentinel Mode', file: 'sentinel-mode', still: 'phone-hub-sentinel' },
      { title: 'Files and recent photos', file: 'phone-hub-files-photos', still: 'phone-hub-files' },
      { title: 'Android screen sharing', file: 'phone-hub-screen-share', still: 'phone-hub-screen-share' },
    ],
  },
  {
    id: 'magic-search',
    title: 'Magic Search',
    platform: 'Desktop',
    status: 'In Development',
    summary: 'Find one file across approved local folders, cloud accounts, projects, and eligible paired-device sources.',
    details: [
      'Inspect source coverage in Index Health, filter results, and see where matching files live. Document text and OCR depend on source permission and local engine support.',
      'Review editable filters translated from natural language. Semantic ranking requires an installed local model. Historical searches depend on available versions and provider access.',
      'Save queries, configure Smart Collections, and review notification or transfer rules. Paired mobile clients search metadata only. Windows runtime acceptance is pending.',
    ],
    demos: [
      { title: 'Results across sources', file: 'magic-search-results', still: 'magic-search-results' },
      { title: 'Index Health', still: 'index-health' },
      { title: 'Document content', file: 'magic-search-document-content', still: 'magic-search-content' },
      { title: 'OCR', file: 'magic-search-ocr' },
      { title: 'Natural-language filters', file: 'magic-search-natural-language' },
      { title: 'Semantic search', file: 'magic-search-semantic' },
      { title: 'Historical search', file: 'magic-search-history' },
      { title: 'Smart Collections', file: 'magic-search-collections', still: 'magic-search-collections' },
      { title: 'Search automation', file: 'magic-search-automation' },
    ],
  },
  {
    id: 'project-sync',
    title: 'Project Sync',
    platform: 'macOS + Windows',
    status: 'In Development',
    summary: 'Keep project files and notes in one workspace and connect eligible folders to Google Drive.',
    details: [
      'The development workflow uses a shared Google Drive folder to sync between a Mac and Windows PC. End-to-end Windows verification is pending.',
      'Review transfers and sync status from the project workspace.',
      'Use supported snapshots, conflict copies, and sync trash to recover earlier files.',
    ],
    demos: [
      { title: 'Project workspace', file: 'project-sync-workspace', still: 'project-sync' },
      { title: 'Project snapshots and recovery', still: 'project-recovery' },
    ],
  },
  {
    id: 'paired-workflows',
    title: 'Paired devices',
    platform: 'macOS, Windows + Android',
    status: 'Available',
    summary: 'Share a file on your local network, browse authorized folders, or keep folders in sync.',
    details: [
      'Nearby Share uses a recipient accept prompt. Paired browsing, Sync Pairs, Universal Sync, and desktop clipboard delivery are separate workflows.',
    ],
    demos: [
      { title: 'Nearby Share', file: 'nearby-share' },
      { title: 'Paired devices on macOS', still: 'paired-devices' },
      { title: 'Windows cloud files', file: 'windows-cloud-files', still: 'windows-cloud-files' },
      { title: 'Android paired files', file: 'android-paired-files', still: 'android-paired-files', portrait: true },
    ],
  },
];
