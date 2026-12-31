export type PhotoAsset = {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly srcSet?: string;
  readonly mobileSrcSet?: string;
  readonly sizes?: string;
  readonly objectPosition?: string;
};

function webpSet(key: string, widths: readonly number[], folder = 'home') {
  return widths.map(w => `/media/${folder}/${key}-${w}.webp ${w}w`).join(', ');
}

export const photographs = {
  "home-hero": {
    "src": "/media/home/home-hero-1920.webp",
    "srcSet": webpSet("home-hero", [640, 960, 1280, 1920, 2560, 3840]),
    "mobileSrcSet": "/media/home/home-hero-mobile-640.webp 640w, /media/home/home-hero-mobile-960.webp 960w",
    "sizes": "100vw",
    "objectPosition": "center 55%",
    "alt": "Long-exposure photograph of commuters moving through an illuminated transit concourse beneath vaulted architectural stonework.",
    "width": 1920,
    "height": 1280
  },
  "home-pov": {
    "src": "/media/home/home-pov-1920.webp",
    "srcSet": webpSet("home-pov", [640, 960, 1280, 1920, 2560, 3840]),
    "mobileSrcSet": "/media/home/home-pov-mobile-640.webp 640w, /media/home/home-pov-mobile-960.webp 960w",
    "sizes": "100vw",
    "objectPosition": "center 60%",
    "alt": "Elevated multi-tier urban highway interchange at night with architectural concrete columns and long-exposure traffic light trails.",
    "width": 1920,
    "height": 1280
  },
  "home-cap-software": {
    "src": "/media/home/home-cap-software-1280.webp",
    "srcSet": webpSet("home-cap-software", [640, 960, 1280, 1920]),
    "sizes": "(max-width: 767px) 100vw, (max-width: 991px) 100vw, 50vw",
    "objectPosition": "center 40%",
    "alt": "Senior software engineer working at an ultrawide dark-mode monitor displaying code and system architecture diagrams.",
    "width": 1280,
    "height": 720
  },
  "home-cap-ai": {
    "src": "/media/home/home-cap-ai-1280.webp",
    "srcSet": webpSet("home-cap-ai", [640, 960, 1280, 1920]),
    "sizes": "(max-width: 767px) 100vw, (max-width: 991px) 50vw, 25vw",
    "alt": "Dark GPU compute server rack and optical fiber interconnects with subtle blue and amber status lights.",
    "width": 1280,
    "height": 720
  },
  "home-cap-saas": {
    "src": "/media/home/home-cap-saas-1280.webp",
    "srcSet": webpSet("home-cap-saas", [640, 960, 1280, 1920]),
    "sizes": "(max-width: 767px) 100vw, (max-width: 991px) 50vw, 25vw",
    "alt": "Two product engineers reviewing dark-mode analytics dashboards together on a laptop in a twilight glass studio.",
    "width": 1280,
    "height": 720
  },
  "home-cap-erp": {
    "src": "/media/home/home-cap-erp-1280.webp",
    "srcSet": webpSet("home-cap-erp", [640, 960, 1280, 1920]),
    "sizes": "(max-width: 767px) 100vw, (max-width: 991px) 50vw, 25vw",
    "alt": "Curved ultrawide monitor on a minimalist dark walnut desk displaying connected enterprise system nodes.",
    "width": 1280,
    "height": 720
  },
  "home-cap-web": {
    "src": "/media/home/home-cap-web-1280.webp",
    "srcSet": webpSet("home-cap-web", [640, 960, 1280, 1920]),
    "sizes": "(max-width: 767px) 100vw, (max-width: 991px) 50vw, 25vw",
    "alt": "Minimalist studio workstation with a matte monitor and smartphone showing dark-mode responsive web layouts.",
    "width": 1280,
    "height": 720
  },
  "home-work-01": {
    "src": "/media/home/home-work-01-1280.webp",
    "srcSet": webpSet("home-work-01", [640, 960, 1280, 1920]),
    "sizes": "(max-width: 991px) 100vw, 33vw",
    "alt": "Operations flight control room with multi-screen telemetry monitoring consoles.",
    "width": 1280,
    "height": 720
  },
  "home-work-02": {
    "src": "/media/home/home-work-02-1280.webp",
    "srcSet": webpSet("home-work-02", [640, 960, 1280, 1920]),
    "sizes": "(max-width: 991px) 100vw, 33vw",
    "alt": "Contemporary dark architectural facade with precision modular glass bays.",
    "width": 1280,
    "height": 720
  },
  "home-work-03": {
    "src": "/media/home/home-work-03-1280.webp",
    "srcSet": webpSet("home-work-03", [640, 960, 1280, 1920]),
    "sizes": "(max-width: 991px) 100vw, 33vw",
    "alt": "Server rack hardware module in an active enterprise compute facility.",
    "width": 1280,
    "height": 720
  },
  "home-research": {
    "src": "/media/home/home-research-1920.webp",
    "srcSet": webpSet("home-research", [640, 960, 1280, 1920, 2560, 3840]),
    "mobileSrcSet": "/media/home/home-research-mobile-640.webp 640w, /media/home/home-research-mobile-960.webp 960w",
    "sizes": "100vw",
    "objectPosition": "center 22%",
    "alt": "Orbital sunrise illuminating Earth's thin blue atmospheric horizon above city lights at night, photographed from the International Space Station.",
    "width": 1920,
    "height": 1280
  },
  "route-about-hero": {
    "src": "/media/routes/route-about-hero-1920.webp",
    "srcSet": webpSet("route-about-hero", [640, 960, 1280, 1920, 2560, 3840], "routes"),
    "mobileSrcSet": "/media/routes/route-about-hero-mobile-640.webp 640w, /media/routes/route-about-hero-mobile-960.webp 960w",
    "sizes": "100vw",
    "objectPosition": "center 40%",
    "alt": "NASA contamination control engineers performing an optical inspection on the OSAM-1 spacecraft bus inside a dark cleanroom.",
    "width": 1920,
    "height": 1280
  },
  "route-cap-overview": {
    "src": "/media/routes/route-cap-overview-1920.webp",
    "srcSet": webpSet("route-cap-overview", [640, 960, 1280, 1920, 2560, 3840], "routes"),
    "sizes": "100vw",
    "objectPosition": "center 40%",
    "alt": "Senior software engineer working at an ultrawide dark-mode monitor displaying code and system architecture diagrams.",
    "width": 1920,
    "height": 1080
  },
  "route-cap-ai": {
    "src": "/media/routes/route-cap-ai-1920.webp",
    "srcSet": webpSet("route-cap-ai", [640, 960, 1280, 1920, 2560, 3840], "routes"),
    "mobileSrcSet": "/media/routes/route-cap-ai-mobile-640.webp 640w, /media/routes/route-cap-ai-mobile-960.webp 960w",
    "sizes": "100vw",
    "objectPosition": "center 45%",
    "alt": "Dark GPU compute server rack and optical fiber interconnects with subtle blue and amber status lights.",
    "width": 1920,
    "height": 1080
  },
  "route-cap-software": {
    "src": "/media/routes/route-cap-software-1920.webp",
    "srcSet": webpSet("route-cap-software", [640, 960, 1280, 1920, 2560, 3840], "routes"),
    "mobileSrcSet": "/media/routes/route-cap-software-mobile-640.webp 640w, /media/routes/route-cap-software-mobile-960.webp 960w",
    "sizes": "100vw",
    "objectPosition": "center 40%",
    "alt": "Senior software engineer working at an ultrawide dark-mode monitor displaying code and system architecture diagrams.",
    "width": 1920,
    "height": 1080
  },
  "route-cap-saas": {
    "src": "/media/routes/route-cap-saas-1920.webp",
    "srcSet": webpSet("route-cap-saas", [640, 960, 1280, 1920, 2560, 3840], "routes"),
    "mobileSrcSet": "/media/routes/route-cap-saas-mobile-640.webp 640w, /media/routes/route-cap-saas-mobile-960.webp 960w",
    "sizes": "100vw",
    "objectPosition": "center 45%",
    "alt": "Two product engineers reviewing dark-mode analytics dashboards together on a laptop in a twilight glass studio.",
    "width": 1920,
    "height": 1080
  },
  "route-cap-erp": {
    "src": "/media/routes/route-cap-erp-1920.webp",
    "srcSet": webpSet("route-cap-erp", [640, 960, 1280, 1920, 2560], "routes"),
    "mobileSrcSet": "/media/routes/route-cap-erp-mobile-640.webp 640w, /media/routes/route-cap-erp-mobile-960.webp 960w",
    "sizes": "100vw",
    "objectPosition": "center 50%",
    "alt": "Curved ultrawide monitor on a minimalist dark walnut desk displaying connected enterprise system nodes.",
    "width": 1920,
    "height": 1080
  },
  "route-cap-web": {
    "src": "/media/routes/route-cap-web-1920.webp",
    "srcSet": webpSet("route-cap-web", [640, 960, 1280, 1920, 2560, 3840], "routes"),
    "mobileSrcSet": "/media/routes/route-cap-web-mobile-640.webp 640w, /media/routes/route-cap-web-mobile-960.webp 960w",
    "sizes": "100vw",
    "objectPosition": "center 50%",
    "alt": "Minimalist studio workstation with a matte monitor and smartphone showing dark-mode responsive web layouts.",
    "width": 1920,
    "height": 1080
  },
  "route-work-hero": {
    "src": "/media/routes/route-work-hero-1920.webp",
    "srcSet": webpSet("route-work-hero", [640, 960, 1280, 1920, 2560, 3840], "routes"),
    "mobileSrcSet": "/media/routes/route-work-hero-mobile-640.webp 640w, /media/routes/route-work-hero-mobile-960.webp 960w",
    "sizes": "100vw",
    "objectPosition": "center 55%",
    "alt": "High-resolution aerial view of illuminated urban streets and port coastline at night.",
    "width": 1920,
    "height": 1080
  },
  "route-work-04": {
    "src": "/media/routes/route-work-04-1280.webp",
    "srcSet": webpSet("route-work-04", [640, 960, 1280, 1920], "routes"),
    "sizes": "(max-width: 991px) 100vw, 33vw",
    "alt": "Aerial container port terminal with gantry cranes and berth operations.",
    "width": 1280,
    "height": 720
  },
  "route-work-05": {
    "src": "/media/routes/route-work-05-1280.webp",
    "srcSet": webpSet("route-work-05", [640, 960, 1280, 1920], "routes"),
    "sizes": "(max-width: 991px) 100vw, 33vw",
    "alt": "Elevated highway interchange with long-exposure traffic light trails at night.",
    "width": 1280,
    "height": 720
  },
  "route-work-06": {
    "src": "/media/routes/route-work-06-1280.webp",
    "srcSet": webpSet("route-work-06", [640, 960, 1280, 1920], "routes"),
    "sizes": "(max-width: 991px) 100vw, 33vw",
    "alt": "APEX submillimetre radio telescope dish illuminated beneath a starry desert sky.",
    "width": 1280,
    "height": 720
  },
  "route-research-hero": {
    "src": "/media/routes/route-research-hero-1920.webp",
    "srcSet": webpSet("route-research-hero", [640, 960, 1280, 1920, 2560, 3840], "routes"),
    "mobileSrcSet": "/media/routes/route-research-hero-mobile-640.webp 640w, /media/routes/route-research-hero-mobile-960.webp 960w",
    "sizes": "100vw",
    "objectPosition": "center 35%",
    "alt": "City lights across central Asia beneath an emerald airglow horizon with docked spacecraft hardware, photographed from the International Space Station.",
    "width": 1920,
    "height": 1280
  },
  "about-hero-machined-assembly-in-shadow": {
    "src": "/media/about-hero-machined-assembly-in-shadow.jpg",
    "alt": "Machined silver metal assembly with a cylindrical shaft on a dark surface.",
    "width": 1344,
    "height": 756
  },
  "capabilities-hero-machined-modules-receding-into-shadow": {
    "src": "/media/capabilities-hero-machined-modules-receding-into-shadow.jpg",
    "alt": "Row of metallic dumbbells receding diagonally in a dark rack with small orange lights.",
    "width": 1344,
    "height": 756
  },
  "capability-milled-slots-in-machined-block": {
    "src": "/media/capability-milled-slots-in-machined-block.jpg",
    "alt": "Close-up of a machined aluminium block cut with a row of identical slots",
    "width": 1024,
    "height": 1024
  },
  "capability-stacked-machined-modules": {
    "src": "/media/capability-stacked-machined-modules.jpg",
    "alt": "Close-up of stacked machined aluminium modules separated by even gaps",
    "width": 1024,
    "height": 1024
  },
  "capability-perforated-metal-lattice-macro": {
    "src": "/media/capability-perforated-metal-lattice-macro.jpg",
    "alt": "Close-up of a precision perforated steel grille with an even grid of round holes",
    "width": 1024,
    "height": 1024
  },
  "capability-machined-clamp-and-fitted-parts": {
    "src": "/media/capability-machined-clamp-and-fitted-parts.jpg",
    "alt": "Close-up of a machined aluminium clamp holding two exactly fitted steel components",
    "width": 864,
    "height": 1152
  },
  "capability-circuit-edge-connector-macro": {
    "src": "/media/capability-circuit-edge-connector-macro.jpg",
    "alt": "Close-up of a circuit board edge connector with dense rows of pins and a single amber indicator light",
    "width": 1024,
    "height": 1024
  },
  "capabilities-hero-cable-harness-macro": {
    "src": "/media/capabilities-hero-cable-harness-macro.jpg",
    "alt": "Metal connector panel with many black cables against dark equipment.",
    "width": 1024,
    "height": 1024
  },
  "long-term-direction-dish-array-under-night-sky": {
    "src": "/media/long-term-direction-dish-array-under-night-sky.jpg",
    "alt": "Radio telescope dishes line a rocky mountain ridge beneath a starry twilight sky.",
    "width": 1024,
    "height": 1024
  },
  "hero-machined-components-blue-and-amber": {
    "src": "/media/hero-machined-components-blue-and-amber.jpg",
    "alt": "Close-up of interlocking silver, blue, and dark metal mechanical components.",
    "width": 1024,
    "height": 1024
  }
} as const;

export type PhotoKey = keyof typeof photographs;

export const projectPlaceholder = '/icons/project-placeholder.svg';

export const brandFonts = [
  {
    "family": "Space Grotesk",
    "file": "space-grotesk.woff2",
    "weight": "500",
    "url": "https://fonts.gstatic.com/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4Cw.woff2"
  },
  {
    "family": "IBM Plex Sans",
    "file": "ibm-plex-sans.woff2",
    "weight": "400 500",
    "url": "https://fonts.gstatic.com/s/ibmplexsans/v23/zYXzKVElMYYaJe8bpLHnCwDKr932-G7dytD-Dmu1syxeKYY.woff2"
  },
  {
    "family": "JetBrains Mono",
    "file": "jetbrains-mono.woff2",
    "weight": "500",
    "url": "https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbV2o-flEEny0FZhsfKu5WU4xD7OwE.woff2"
  }
] as const;
