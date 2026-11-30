// One Phosphor icon per project, used on cards, detail pages and the command palette.
import {
  AddressBookIcon, AppWindowIcon, CalendarDotsIcon, ChartBarIcon, ChatCircleTextIcon, ClipboardTextIcon, ClockIcon,
  DesktopIcon, EnvelopeOpenIcon, EnvelopeSimpleIcon, FileXlsIcon, FunnelIcon, GitDiffIcon, GlobeIcon, GridNineIcon,
  LinkIcon, LinkSimpleIcon, MagnifyingGlassIcon, PencilLineIcon, PhoneIcon, QrCodeIcon, RobotIcon, StorefrontIcon,
} from '@phosphor-icons/react'

const ICONS = {
  'vefogix-studio': DesktopIcon,
  'vex-ai': RobotIcon,
  'vefogix-studio-web': GlobeIcon,
  'contact-details-finder': AddressBookIcon,
  'reply-drafter-ai': ChatCircleTextIcon,
  'index-checker': MagnifyingGlassIcon,
  'maps-rank-grid': GridNineIcon,
  'live-url-finder': LinkSimpleIcon,
  'email-utilization-checker': EnvelopeSimpleIcon,
  'gmb-audit': ClipboardTextIcon,
  'gmb-content-ai': PencilLineIcon,
  'review-link-qr-kit': QrCodeIcon,
  'gmb-manager': StorefrontIcon,
  'domain-listing-comparator': GitDiffIcon,
  'contact-details-finder-web': AddressBookIcon,
  'domain-age-checker': CalendarDotsIcon,
  'domain-insights': ChartBarIcon,
  'email-utilization-checker-web': EnvelopeOpenIcon,
  'number-generator': PhoneIcon,
  'domain-distiller': FunnelIcon,
  'utm-link-builder': LinkIcon,
  'gsc-last-crawl-checker': ClockIcon,
  'ranking-report-filter': FileXlsIcon,
}

export const projectIcon = (slug) => ICONS[slug] || AppWindowIcon
