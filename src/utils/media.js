const IMAGE_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/gif',
]);

const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.gif'];
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

function hasImageExtension(fileName = '') {
  const lower = fileName.toLowerCase();
  return IMAGE_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

function isJsonFile(file) {
  if (!file) return false;
  const lower = (file.name || '').toLowerCase();
  return file.type === 'application/json' || lower.endsWith('.json');
}

export function isValidLottieJson(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return false;
  }
  const hasLayers = Array.isArray(data.layers);
  const hasVersion = typeof data.v === 'string' || typeof data.v === 'number';
  const hasDimensions =
    typeof data.w === 'number' && typeof data.h === 'number';

  return hasLayers && (hasVersion || hasDimensions);
}

export function revokeObjectUrl(url) {
  if (typeof url === 'string' && url.startsWith('blob:')) {
    URL.revokeObjectURL(url);
  }
}

export async function parseMediaUpload(file) {
  if (!file) {
    return {
      ok: false,
      error: 'No file selected.',
    };
  }

  if (file.size > MAX_FILE_BYTES) {
    return {
      ok: false,
      error: 'File is too large. Please choose a file under 5 MB.',
    };
  }

  const isImage =
    IMAGE_MIME_TYPES.has(file.type) || hasImageExtension(file.name);

  if (isImage) {
    const url = URL.createObjectURL(file);
    return {
      ok: true,
      media: {
        kind: 'image',
        name: file.name,
        url,
        lottieData: null,
        error: '',
      },
    };
  }

  if (isJsonFile(file)) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);

      if (!isValidLottieJson(parsed)) {
        return {
          ok: false,
          error:
            'JSON file does not look like a valid Lottie animation (missing layers/dimensions).',
        };
      }

      return {
        ok: true,
        media: {
          kind: 'lottie',
          name: file.name,
          url: '',
          lottieData: parsed,
          error: '',
        },
      };
    } catch {
      return {
        ok: false,
        error: 'Could not parse JSON file. Please upload a valid Lottie JSON.',
      };
    }
  }

  return {
    ok: false,
    error: 'Unsupported format. Upload PNG, JPG, JPEG, GIF, or Lottie JSON.',
  };
}
