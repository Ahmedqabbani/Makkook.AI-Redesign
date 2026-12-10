import { Icon, addCollection } from '@iconify/react';

// Offline-registered Streamline Flex Line icon definitions (@iconify-json/streamline-flex, 14x14 grid)
addCollection({
  prefix: 'streamline-flex',
  width: 14,
  height: 14,
  icons: {
    'book-reading': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M6.645 3.144A8.24 8.24 0 0 0 1.897.558C1.372.483.944.909.887 1.435c-.297 2.786-.3 4.344 0 7.13a.91.91 0 0 0 .789.886a8.2 8.2 0 0 1 2.9.968m2.07-5.657V3.144m5.757 5.421c.348-2.784.367-4.346 0-7.13c-.044-.334-.485-.951-1.01-.877a8.24 8.24 0 0 0-4.747 2.586m6.679 10.306c.173-2.09-1.744-3.472-4-3.472V7.355a1.25 1.25 0 0 0-2.5 0v4.096l-.5.214a1.99 1.99 0 0 0-1.212 1.786"/>',
    },
    trophy: {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3.54 6.998h-.387c-.584-.123-1.127-.464-1.551-.983c-.541-.662-.845-1.56-.845-2.496V2.022c0-.184.12-.347.298-.4v0a20.83 20.83 0 0 1 11.894 0v0a.42.42 0 0 1 .297.4V3.52c0 .936-.304 1.834-.845 2.496c-.427.522-.973.864-1.56.985h-.38m-3.465 3.222v3.027m-2.404 0H9.4"/><path d="M3.522 6.596c.06 1.91 1.568 3.62 3.48 3.62v0c1.945 0 3.41-1.68 3.478-3.624q.02-.549.02-1.11c0-1.515-.102-3.058-.267-4.427C9.193.823 8.125.75 7.002.75c-1.124 0-2.214.064-3.232.305a36 36 0 0 0-.248 5.54"/></g>',
    },
    rocket: {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5.519 11.462a1.55 1.55 0 0 0-.731.722c-.24.497-.638.973-1.19.973H3.36c-.45 0-.853-.3-.925-.745c-.412-2.51.655-4.553 1.931-5.161m4.69 4.211c.371.186.596.443.73.722c.24.497.638.973 1.19.973h.238c.45 0 .853-.3.926-.745c.414-2.524-.668-4.576-1.953-5.171"/><path d="M7.274.843C2.669 2.614 4.47 8.961 5.503 11.471h3.542C10.08 8.96 11.88 2.614 7.274.842m0 7.315v5"/><path d="M10.143 4.386H4.405C4.698 2.85 5.523 1.516 7.274.843c1.75.673 2.576 2.008 2.869 3.543"/></g>',
    },
    'office-building-1': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M2.272 13.25h-.176a.97.97 0 0 1-.975-.89c-.207-2.83-.108-7.18.26-10.207c.087-.71.583-1.286 1.287-1.417C3.344.61 4.199.5 4.98.5s1.636.11 2.313.236c.703.13 1.198.709 1.278 1.42c.074.665.137 1.214.195 2.031M3.737 2.853h2.486M3.737 4.98h2.486M.5 13.25h4.375m8.625.25a3.352 3.352 0 0 0-6.507 0m3.254-4.125c1.04 0 1.624-.585 1.624-1.625s-.585-1.625-1.625-1.625s-1.625.585-1.625 1.625s.585 1.625 1.625 1.625"/>',
    },
    'earth-1': {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M2.949 9.383a1.67 1.67 0 0 0 1.668-1.668v-1.43a1.67 1.67 0 0 1 1.668-1.668A1.67 1.67 0 0 0 7.953 2.95V.796A10 10 0 0 0 7 .75C3 .75.75 3 .75 7c0 .881.11 1.677.322 2.383zm7.868 2.497v.396m0 0C12.4 11.256 13.25 9.46 13.25 7v-.065l-.055-.03a3.4 3.4 0 0 0-1.544-.382h-2.03a1.668 1.668 0 1 0 0 3.337a1.19 1.19 0 0 1 1.192 1.191v1.227z"/><path d="M7 13.25c4 0 6.25-2.25 6.25-6.25S11 .75 7 .75S.75 3 .75 7S3 13.25 7 13.25"/></g>',
    },
    stopwatch: {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M7 13.25c3.2 0 5-1.8 5-5s-1.8-5-5-5s-5 1.8-5 5s1.8 5 5 5M5.5.75h3M7 .75v2.5m-6.227.333a7.8 7.8 0 0 1 1.596-1.586m10.858 1.586a7.8 7.8 0 0 0-1.595-1.586"/><path d="M7 6.26v2l1.2 1.2"/></g>',
    },
    'shield-1': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M.797 6.75c0-3.697 1.55-5.282 2.068-5.81h8.27c.517.528 2.068 2.113 2.068 5.81c0 4.224-4.073 5.782-6.14 6.31C4.994 12.532.796 10.974.796 6.749"/>',
    },
    'rotate-right-circle': {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9.707 6.49A3 3 0 1 0 8.987 9"/><path d="M7 13.25c4 0 6.25-2.25 6.25-6.25S11 .75 7 .75S.75 3 .75 7S3 13.25 7 13.25"/><path d="M10.4 4.474q.158 1.178-.69 2.01q-1.176.158-2.009-.69"/></g>',
    },
    database: {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M1.417 3.395a44 44 0 0 0-.12 3.016c0 1.268.147 2.845.27 3.94c.095.842.564 1.598 1.338 1.945c.95.426 2.407.912 4.095.912s3.144-.487 4.095-.912c.774-.346 1.243-1.103 1.337-1.945c.124-1.095.271-2.672.271-3.94c0-.978-.057-1.94-.134-2.884"/><path d="M7 5.74c3.577 0 5.588-.89 5.588-2.474C12.588 1.683 10.577.792 7 .792s-5.589.89-5.589 2.474S3.423 5.74 7 5.74M1.344 8a12.48 12.48 0 0 0 11.312 0v0"/></g>',
    },
    'computer-chip-1': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M.869 9.05h2.084m8.087 0h2.085M9.132 2.953V.87m0 12.27v-2.084M.869 4.95h2.084m1.915-1.997V.87m6.172 4.08h2.085m-8.257 8.19v-2.084m-1.811-1.04c.054.48.435.861.915.916c.973.111 1.987.244 3.028.244c1.042 0 2.055-.133 3.029-.244a1.04 1.04 0 0 0 .914-.916c.108-.97.233-1.979.233-3.016s-.125-2.047-.233-3.016a1.04 1.04 0 0 0-.914-.916c-.974-.11-1.987-.244-3.029-.244s-2.055.133-3.028.244a1.04 1.04 0 0 0-.915.916c-.107.97-.232 1.979-.232 3.016s.125 2.047.232 3.016M7 8.009h1.448"/>',
    },
    table: {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M4.983 5.5v7.656M.838 9h12.323M.96 10.269a3.13 3.13 0 0 0 2.753 2.76c1.07.119 2.167.221 3.287.221s2.218-.102 3.287-.222a3.13 3.13 0 0 0 2.753-2.76c.114-1.063.21-2.155.21-3.268s-.096-2.205-.21-3.269a3.13 3.13 0 0 0-2.753-2.76C9.217.853 8.12.75 7 .75S4.782.852 3.713.972A3.13 3.13 0 0 0 .96 3.732C.846 4.794.75 5.886.75 7s.096 2.205.21 3.269"/><path d="M.802 5.5h12.396a43 43 0 0 0-.158-1.769a3.13 3.13 0 0 0-2.753-2.76C9.217.853 8.12.75 7 .75S4.782.852 3.712.972A3.13 3.13 0 0 0 .96 3.732C.897 4.311.84 4.901.802 5.5"/></g>',
    },
    'check-square': {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M.96 10.269a3.13 3.13 0 0 0 2.753 2.76c1.07.119 2.167.221 3.287.221s2.218-.102 3.287-.222a3.13 3.13 0 0 0 2.753-2.76c.114-1.063.21-2.155.21-3.268s-.096-2.205-.21-3.269a3.13 3.13 0 0 0-2.753-2.76C9.217.853 8.12.75 7 .75S4.782.852 3.713.972A3.13 3.13 0 0 0 .96 3.732C.846 4.794.75 5.886.75 7s.096 2.205.21 3.269"/><path d="M4.5 7.625L6.318 9.5c.856-2.458 1.568-3.536 3.182-5"/></g>',
    },
    'block-2': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M7 13.25c4 0 6.25-2.25 6.25-6.25S11 .75 7 .75S.75 3 .75 7S3 13.25 7 13.25m-4.625-1.625l9.25-9.25m0 9.25l-9.25-9.25"/>',
    },
    'layers-1': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M1.233 3.087c-.644.386-.643.942-.003 1.33c.63.38 1.288.77 2.038 1.13s1.562.675 2.356.977c.807.308 1.967.308 2.771-.001c.787-.303 1.59-.618 2.337-.976a25 25 0 0 0 2.035-1.121c.644-.386.644-.943.003-1.33c-.63-.38-1.288-.77-2.038-1.13S9.17 1.291 8.376.988C7.569.681 6.409.681 5.605.99c-.787.302-1.59.618-2.337.976c-.746.358-1.405.743-2.035 1.12M13.25 7.795a27 27 0 0 1-2.205 1.12c-.81.359-1.68.675-2.533.977c-.871.309-2.128.309-3.003.001c-.86-.302-1.74-.617-2.553-.977S1.43 8.166.747 7.786M13.25 10.92a27 27 0 0 1-2.205 1.12c-.81.359-1.68.675-2.533.977c-.871.309-2.128.309-3.003.002c-.86-.303-1.74-.618-2.553-.978S1.43 11.29.747 10.91"/>',
    },
    'play-list-4': {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M4.853 7c0 .563.097 1.371.19 2.02c.082.575.65.944 1.199.75C7.558 9.3 8.785 8.58 9.629 7.5a.81.81 0 0 0 0-1.002c-.844-1.08-2.071-1.8-3.387-2.269c-.548-.195-1.117.175-1.2.75c-.092.648-.189 1.457-.189 2.02"/><path d="M.96 10.269a3.13 3.13 0 0 0 2.753 2.76c1.07.119 2.167.221 3.287.221s2.218-.102 3.287-.222a3.13 3.13 0 0 0 2.753-2.76c.114-1.063.21-2.155.21-3.268s-.096-2.205-.21-3.269a3.13 3.13 0 0 0-2.753-2.76C9.217.853 8.12.75 7 .75S4.782.852 3.713.972A3.13 3.13 0 0 0 .96 3.732C.846 4.794.75 5.886.75 7s.096 2.205.21 3.269"/></g>',
    },
    'calendar-mark': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M4 6.05h.5m-.5 3h.5m2.25-3h.5m2.25 0h.5m-3.25 3h.5m-6.052 1.475c.161 1.44 1.331 2.582 2.778 2.652c1 .048 2.021.073 3.13.073s2.13-.025 3.13-.073c1.447-.07 2.617-1.212 2.778-2.652c.109-.97.198-1.963.198-2.975s-.09-2.006-.198-2.976c-.161-1.44-1.331-2.582-2.778-2.652c-1-.048-2.021-.073-3.13-.073s-2.13.025-3.13.073c-1.447.07-2.617 1.213-2.778 2.652C1.089 5.544 1 6.537 1 7.55s.09 2.006.198 2.975M4.253.75v2.5M9.75.75v2.5"/>',
    },
    'expand-window-1': {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M8.738 12.961c-.267.04-1.056.12-2.075.12c-1.25 0-2.47-.138-3.649-.275a2.09 2.09 0 0 1-1.833-1.837C1.049 9.795.919 8.58.919 7.337c0-1.168.096-2.022.144-2.303"/><path d="M3.905 8.246c.105.96.875 1.73 1.835 1.84c.864.098 1.754.188 2.663.188c.91 0 1.8-.09 2.664-.188c.96-.11 1.73-.88 1.835-1.84c.095-.86.18-1.745.18-2.65s-.086-1.79-.18-2.65a2.09 2.09 0 0 0-1.835-1.838c-.864-.099-1.755-.19-2.664-.19s-1.799.091-2.663.19c-.96.11-1.73.879-1.835 1.839c-.095.86-.18 1.745-.18 2.65s.085 1.79.18 2.65Zm2.814-.965l3.235-3.235"/><path d="M9.954 6.874c.53-.53.53-1.945 0-2.828c-.883-.53-2.298-.53-2.828 0"/></g>',
    },
    'camera-video': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M3.564 5.686c1.55 0 2.421-.872 2.421-2.422S5.114.843 3.564.843s-2.421.872-2.421 2.421c0 1.55.871 2.422 2.421 2.422m6.294 0c1.072 0 1.675-.603 1.675-1.675s-.603-1.675-1.675-1.675c-1.071 0-1.674.603-1.674 1.675s.603 1.675 1.674 1.675M4.09 12.992a1.045 1.045 0 0 1-.94-.886c-.089-.604-.18-1.23-.18-1.872c0-.64.091-1.267.18-1.872c.071-.475.462-.843.94-.885l.246-.021c.81-.071 1.647-.144 2.505-.144c.859 0 1.697.073 2.506.144l.245.021c.479.042.87.41.94.885c.038.258.077.52.108.784c.566-.253 1.241-.64 1.697-.913c.27-.162.628-.045.72.257c.376 1.224.383 2.33.006 3.506c-.095.296-.447.407-.714.247c-.455-.273-1.138-.665-1.709-.92c-.031.265-.07.526-.108.783c-.07.475-.461.844-.94.886l-.245.02c-.81.072-1.647.145-2.506.145s-1.696-.073-2.505-.144z"/>',
    },
    'mail-send-envelope': {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M1.032 10.537a2.09 2.09 0 0 0 1.852 1.814c1.329.14 2.705.286 4.116.286s2.787-.147 4.116-.286a2.09 2.09 0 0 0 1.852-1.814c.142-1.144.282-2.326.282-3.537s-.14-2.393-.282-3.537a2.09 2.09 0 0 0-1.852-1.815C9.787 1.51 8.41 1.364 7 1.364s-2.787.147-4.116.286a2.09 2.09 0 0 0-1.852 1.814C.89 4.607.75 5.79.75 7s.14 2.393.282 3.537"/><path d="m1.06 3.204l4.702 3.708a2 2 0 0 0 2.476 0l4.702-3.708"/></g>',
    },
    'location-pin-3': {
      body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M11.31 10h.067a1 1 0 0 1 .887.538l1.163 2.23a.5.5 0 0 1-.443.732H1.009a.5.5 0 0 1-.445-.728l1.14-2.228A1 1 0 0 1 2.596 10h.065"/><path d="M7.058.5h-.117a4.66 4.66 0 0 0-4.65 4.33c-.086 1.189.183 2.395.905 3.343c.902 1.185 1.819 2.006 3.267 2.976a.965.965 0 0 0 1.073 0c1.449-.97 2.365-1.79 3.268-2.976c.722-.948.99-2.154.905-3.343A4.66 4.66 0 0 0 7.059.5"/><path d="M7 6.5c.96 0 1.5-.54 1.5-1.5S7.96 3.5 7 3.5S5.5 4.04 5.5 5S6.04 6.5 7 6.5"/></g>',
    },
    // Complementary Flex Line 14x14 curved navigation primitives matching Streamline Flex geometry
    'arrow-right-line': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M1.75 7h10.5M8.75 3.25c1.25 1.4 2.45 2.55 3.5 3.75c-1.05 1.2-2.25 2.35-3.5 3.75"/>',
    },
    'arrow-left-line': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M12.25 7H1.75M5.25 3.25C4 4.65 2.8 5.8 1.75 7c1.05 1.2 2.25 2.35 3.5 3.75"/>',
    },
    'arrow-up-right-line': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M3.25 10.75l7.5-7.5M5 3.15c2-.1 3.9-.1 5.75.1c.2 1.85.2 3.75.1 5.75"/>',
    },
    'chevron-down-line': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M2.5 5c1.5 1.75 3 3.25 4.5 4.5C8.5 8.25 10 6.75 11.5 5"/>',
    },
    'check-line': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M2.25 7.5L5.4 10.75c1.6-3.75 3.45-6 6.35-7.75"/>',
    },
    'menu-line': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M1.75 3.5h10.5M1.75 7h10.5M1.75 10.5h10.5"/>',
    },
    'close-line': {
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M2.5 2.5l9 9m0-9l-9 9"/>',
    },
  },
});

export type FlexIconName =
  | 'arrow-right'
  | 'arrow-left'
  | 'arrow-up-right'
  | 'award'
  | 'book-open'
  | 'building'
  | 'calendar'
  | 'check'
  | 'check-circle'
  | 'chevron-down'
  | 'clock'
  | 'close'
  | 'cpu'
  | 'database'
  | 'external-link'
  | 'globe'
  | 'layers'
  | 'mail'
  | 'map-pin'
  | 'menu'
  | 'play'
  | 'refresh'
  | 'rocket'
  | 'shield'
  | 'spreadsheet'
  | 'video'
  | 'x-circle';

const ICON_MAP: Record<FlexIconName, string> = {
  'arrow-right': 'streamline-flex:arrow-right-line',
  'arrow-left': 'streamline-flex:arrow-left-line',
  'arrow-up-right': 'streamline-flex:arrow-up-right-line',
  award: 'streamline-flex:trophy',
  'book-open': 'streamline-flex:book-reading',
  building: 'streamline-flex:office-building-1',
  calendar: 'streamline-flex:calendar-mark',
  check: 'streamline-flex:check-line',
  'check-circle': 'streamline-flex:check-square',
  'chevron-down': 'streamline-flex:chevron-down-line',
  clock: 'streamline-flex:stopwatch',
  close: 'streamline-flex:close-line',
  cpu: 'streamline-flex:computer-chip-1',
  database: 'streamline-flex:database',
  'external-link': 'streamline-flex:expand-window-1',
  globe: 'streamline-flex:earth-1',
  layers: 'streamline-flex:layers-1',
  mail: 'streamline-flex:mail-send-envelope',
  'map-pin': 'streamline-flex:location-pin-3',
  menu: 'streamline-flex:menu-line',
  play: 'streamline-flex:play-list-4',
  refresh: 'streamline-flex:rotate-right-circle',
  rocket: 'streamline-flex:rocket',
  shield: 'streamline-flex:shield-1',
  spreadsheet: 'streamline-flex:table',
  video: 'streamline-flex:camera-video',
  'x-circle': 'streamline-flex:block-2',
};

interface FlexIconProps {
  name: FlexIconName;
  className?: string;
  'aria-hidden'?: boolean;
}

export function FlexIcon({
  name,
  className = 'h-4 w-4',
  'aria-hidden': ariaHidden = true,
}: FlexIconProps) {
  return (
    <Icon
      icon={ICON_MAP[name]}
      className={className}
      aria-hidden={ariaHidden}
    />
  );
}
