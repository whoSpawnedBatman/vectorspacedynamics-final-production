# Earth Texture Attribution & Sources

All satellite imagery textures used in `src/components/effects/orbital-sunrise.tsx` are derived from public-domain NASA Earth Observatory datasets (no copyright restrictions for commercial or non-commercial use; attribution provided as courtesy).

## Assets

1. **Day Surface (`earth-day-4k.jpg` — 799.8 KB / `earth-day-2k.jpg` — 182.9 KB)**
   - **Dataset**: NASA Blue Marble Next Generation (equirectangular, cloud-free surface imagery, `4096 × 2048` raw).
   - **Source**: `turban/webgl-earth` (`2_no_clouds_4k.jpg`), derived from NASA Earth Observatory Blue Marble.
   - **License**: Public Domain (U.S. Government Work / NASA Earth Observatory).
   - **Credit**: NASA Earth Observatory / Blue Marble.

2. **Nighttime City Lights (`earth-night-8k.jpg` — 1249.1 KB / `earth-night-4k.jpg` — 435.5 KB / `earth-night-2k.jpg` — 111.8 KB)**
   - **Dataset**: NASA Black Marble / Earth at Night (equirectangular composite, `13500 × 6750` raw).
   - **Source**: Wikimedia Commons `File:The_earth_at_night.jpg`, derived from NASA Goddard Space Flight Center / Earth Observatory.
   - **License**: Public Domain (U.S. Government Work / NASA).
   - **Credit**: NASA Earth Observatory / NOAA NGDC.

3. **Cloud Coverage (`earth-clouds-4k.jpg` — 1025.3 KB / `earth-clouds-2k.jpg` — 284.4 KB)**
   - **Dataset**: NASA global satellite-derived fair-weather cloud layer (`4096 × 2048` alpha channel extracted to grayscale density JPEG).
   - **Source**: `turban/webgl-earth` (`fair_clouds_4k.png`), derived from NASA Earth Observatory cloud composites.
   - **License**: Public Domain (U.S. Government Work / NASA).
   - **Credit**: NASA Earth Observatory.

## Sampling & Wrap

- Spherical ray-sphere / inverse-orthographic projection inside WebGL2 fragment shader.
- Equirectangular wrap (`gl.REPEAT` longitude, `gl.CLAMP_TO_EDGE` latitude), mipmapped linear filtering, and anisotropic filtering where supported by the GPU.
