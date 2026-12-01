export const MAX_DATA_FILE_BYTES = 20 * 1024 * 1024;

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

export function validateDataDocuments(value, { upload = false } = {}) {
  if (!Array.isArray(value) || (upload && value.length === 0)) throw new Error('File phải chứa một mảng danh mục dữ liệu');
  const seen = new Set();

  return value.map((doc, index) => {
    if (!isObject(doc) || typeof doc.key !== 'string' || !doc.key.trim()
      || typeof doc.name !== 'string'
      || typeof doc.icon !== 'string'
      || !Object.hasOwn(doc, 'data')
      || seen.has(doc.key)) throw new Error(`Danh mục thứ ${index + 1} không hợp lệ hoặc trùng key`);
    if (
      upload
      && (Object.keys(doc).length !== 4
        || !['key', 'name', 'icon', 'data'].every(key => Object.hasOwn(doc, key)))
    ) throw new Error(`Danh mục ${doc.key} phải có đúng key, name, icon và data`);
    seen.add(doc.key);

    return {
      key: doc.key,
      name: doc.name,
      icon: doc.icon,
      data: doc.data
    };
  });
};

export function parseDataFile(text) {
  return validateDataDocuments(JSON.parse(text.replace(/^\uFEFF/, '')), { upload: true });
};