export async function compressJsonGZip(value) {
  if (typeof CompressionStream !== 'function') throw new Error('Trình duyệt chưa hỗ trợ nén GZIP. Hãy cập nhật trình duyệt.');
  const json = JSON.stringify(value);
  if (typeof json !== 'string') throw new Error('Dữ liệu JSON không hợp lệ');
  const encoded = new TextEncoder().encode(json);
  const stream = new Blob([encoded]).stream().pipeThrough(new CompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
};
