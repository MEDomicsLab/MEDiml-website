export function detectOs() {
  if (typeof navigator === "undefined") return null;
  const source = [navigator.userAgentData?.platform, navigator.platform, navigator.userAgent]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  if (/iphone|ipad|ipod|android|mobile/.test(source)) return null;
  if (/mac/.test(source)) return macArch();
  if (/win/.test(source)) return "windows";
  if (/linux|x11|cros/.test(source)) return "linux";
  return null;
}

// Browsers report "Intel" on every Mac, so infer the chip from the WebGL GPU name.
function macArch() {
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const gpu = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    if (/intel|amd|radeon|nvidia/i.test(gpu)) return "mac-x64";
  } catch {
    // WebGL unavailable: fall back to Apple Silicon.
  }
  return "mac-arm64";
}
