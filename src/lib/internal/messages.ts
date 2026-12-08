const en = {
  connectedServices: 'Connected services',
  skipToContent: 'Skip to content',
  applicationSidebar: 'Application sidebar',
  mainNavigation: 'Main navigation',
  sidebarNote: 'A little more in order.',
  mobileNavigation: 'Mobile navigation',
  menu: 'Menu',
  allDestinations: 'All destinations',
  closeMenu: 'Close menu',
  allNavigation: 'All navigation',
  close: 'Close',
};

const de = {
  connectedServices: 'Verbundene Dienste',
  skipToContent: 'Zum Inhalt springen',
  applicationSidebar: 'Seitenleiste',
  mainNavigation: 'Hauptnavigation',
  sidebarNote: 'Ein wenig mehr Ordnung.',
  mobileNavigation: 'Mobile Navigation',
  menu: 'Menü',
  allDestinations: 'Alle Bereiche',
  closeMenu: 'Menü schließen',
  allNavigation: 'Alle Bereiche',
  close: 'Schließen',
} satisfies typeof en;

export function getMessages(locale?: string) {
  const language = locale?.toLowerCase().split('-')[0];
  return language === 'de' ? de : en;
}
