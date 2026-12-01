import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { IconFileUpload, IconRefresh, IconLock, IconCopy } from '@tabler/icons-react';
import { Button, Dialog, ErrorState, Skeleton, Tabs, toast, toastError } from '@/shared/components/ui';
import { copyText } from '@/shared/library/clipboard';
import CatalogIcon from '@/shared/components/ui/CatalogIcon';
import Head from '@/features/administration/Head';
import useRemoteResource from '@/shared/hooks/useRemoteResource';
import useRequestPending from '@/shared/hooks/useRequestPending';
import { MAX_DATA_FILE_BYTES, parseDataFile } from '@/features/administration/dataUtils';
import * as api from '@/shared/library/api';

const VIEW_HEIGHT = 'h-[clamp(22rem,62dvh,48rem)] min-h-72';

const VIEW_OPTIONS = {
  readOnly: true,
  domReadOnly: true,
  automaticLayout: true,
  minimap: { enabled: false },
  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
  fontSize: 12,
  lineHeight: 20,
  lineNumbers: 'off',
  scrollBeyondLastLine: false,
  wordWrap: 'on',
  wrappingIndent: 'indent',
  renderValidationDecorations: 'off'
};

function ViewSkeleton() {
  return (
    <div className={`${VIEW_HEIGHT} space-y-2.5 bg-bg p-4`} aria-busy='true'>
      {[40, 62, 55, 70, 48, 66, 35, 58, 44, 30].map((w, i) => (
        <Skeleton
          key={i}
          className='h-3'
          style={{ width: `${w}%`, marginLeft: `${(i % 3) * 1.5}rem` }}
        />
      ))}
    </div>
  );
};

function DataSkeleton() {
  return (
    <div aria-busy='true' className='space-y-4'>
      <div className='flex min-w-0 gap-1 overflow-hidden rounded-xl border border-line bg-panel p-1'>{Array.from({ length: 16 }, (_, i) => <Skeleton key={i} className='h-11 w-28 shrink-0 rounded-lg' />)}</div>
      <section className='ui-card min-w-0 overflow-hidden'>
        <div className='flex min-h-[46px] items-center gap-2 border-b border-line px-3 py-2.5'>
          <Skeleton className='size-4 shrink-0' />
          <Skeleton className='h-3 w-40 max-w-full' />
          <Skeleton className='ml-auto h-8 w-24 shrink-0' />
        </div>
        <ViewSkeleton />
      </section>
    </div>
  );
};

function DataViewer({ doc }) {
  const value = useMemo(() => JSON.stringify(doc.data, null, 2), [doc.data]);

  return (
    <section className='ui-card min-w-0 overflow-hidden'>
      <div
        className='flex min-h-[46px] min-w-0 items-center gap-2 border-b border-line px-3 py-2.5 text-xs text-mute'
      >
        <IconLock size={16} className='shrink-0' />
        <span className='min-w-0 flex-1 truncate'>{doc.name || doc.key} · Chỉ đọc</span>
        <Button variant='quiet' size='sm' className='shrink-0' onClick={() => copyText(value, 'Đã sao chép dữ liệu JSON')}>
          <IconCopy size={15} /> Sao chép
        </Button>
      </div>
      <div className={VIEW_HEIGHT}>
        <Editor
          key={doc.key}
          value={value}
          language='json'
          theme='vs-dark'
          options={{ ...VIEW_OPTIONS, ariaLabel: `${doc.name || doc.key} — dữ liệu chỉ đọc` }}
          loading={<ViewSkeleton />}
        />
      </div>
    </section>
  );
};

export default function AdminData() {
  const { section } = useParams();
  const navigate = useNavigate();
  const pending = useRequestPending();
  const { data, loading, error, reload } = useRemoteResource(async () => (await api.adminData()).data);
  const [file, setFile] = useState(null);
  const [reading, setReading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const busy = useRef(false);
  const input = useRef(null);
  const active = data?.find(doc => doc.key === section) ?? data?.[0];
  useEffect(() => {
    if (active && section !== active.key) navigate(`/administrator/data/${encodeURIComponent(active.key)}`, { replace: true });
  }, [active?.key, section, navigate]);
  const tabs = useMemo(() => (data || []).map(doc => [
    doc.key,
    doc.name || doc.key,
    ({ size, className }) => (
      <CatalogIcon
        svg={doc.icon}
        size={size}
        className={className}
      />
    )
  ]), [data]);
  const chooseFile = async (event) => {
    const selected = event.target.files?.[0];
    event.target.value = '';
    if (!selected || busy.current) return;

    if (selected.size > MAX_DATA_FILE_BYTES) {
      toast('File dữ liệu không được vượt quá 20 MB', 'err');

      return;
    }

    busy.current = true;
    setReading(true);

    try {
      const documents = parseDataFile(await selected.text());
      setFile({
        name: selected.name,
        size: selected.size,
        documents
      });
    } catch (e) {
      toastError(e);
    } finally {
      busy.current = false;
      setReading(false);
    }
  };
  const upload = async () => {
    if (!file || busy.current || api.getPendingRequestCount() > 0) return;
    busy.current = true;
    setUploading(true);

    try {
      const result = await api.adminSaveData(file.documents);
      setFile(null);
      toast(result.message || 'Cập nhật dữ liệu thành công');
      await reload();
    } catch (e) {
      toastError(e);
    } finally {
      busy.current = false;
      setUploading(false);
    }
  };

  return (
    <div className='min-w-0 space-y-4'>
      <Head title='Dữ liệu' sub='Xem dữ liệu theo danh mục · Cập nhật toàn bộ bằng file JSON' />
      <div
        className='flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-panel px-3 py-2.5'
      >
        <p className='min-w-0 text-xs text-mute'>{data ? `${data.length} danh mục · Chỉ đọc` : 'Cấu hình dữ liệu'}</p>
        <div className='flex flex-wrap gap-2'>
          <input
            ref={input}
            type='file'
            accept='.json,.txt,application/json,text/plain'
            className='sr-only'
            tabIndex={-1}
            aria-label='Chọn file dữ liệu JSON'
            onChange={chooseFile}
          />
          <Button
            requestAction
            variant='ghost'
            disabled={loading || uploading}
            onClick={reload}
          ><IconRefresh size={16} /> Tải lại</Button>
          <Button
            disabled={reading || uploading}
            loading={reading}
            onClick={() => input.current?.click()}
          ><IconFileUpload size={16} /> Upload dữ liệu</Button>
        </div>
      </div>
      {!data
        ? error ? <ErrorState
          message={error}
          onRetry={reload}
          loading={loading}
        /> : <DataSkeleton />
        : <>
          {error && <p role='alert' className='text-xs text-bad'>{error}</p>}
          {active
            ? <>
              <Tabs
                tabs={tabs}
                value={active.key}
                label='Danh mục dữ liệu'
                onChange={key => navigate(`/administrator/data/${encodeURIComponent(key)}`)}
              />
              <DataViewer doc={active} />
            </>
            : <div className='ui-card p-5 text-sm text-mute'>Chưa có danh mục dữ liệu. Upload file JSON để cập nhật.</div>}
        </>}
      <Dialog
        open={!!file}
        title='Cập nhật toàn bộ dữ liệu từ file'
        closeDisabled={uploading}
        onClose={() => {
          if (!uploading) setFile(null);
        }}
      >
        {file
          && <div className='space-y-3'>
            <p className='break-all text-sm font-bold'>{file.name}</p>
            <p className='text-xs text-mute'>{file.documents.length} danh mục · {Math.ceil(file.size / 1024).toLocaleString('vi-VN')} KB</p>
            <div className='max-h-40 space-y-1 overflow-y-auto rounded-lg border border-line bg-bg p-3'>
              {file.documents.map(doc => <p key={doc.key} className='break-all text-xs'>{doc.name || doc.key} <span className='text-mute'>({doc.key})</span></p>)}
            </div>
            <p className='text-xs leading-relaxed text-mute'>Toàn bộ danh mục trong file sẽ được gửi trong một request. Danh mục trùng key được cập nhật, danh mục mới được thêm; danh mục không có trong file không bị xóa.</p>
            <div className='grid grid-cols-2 gap-2'>
              <Button
                variant='ghost'
                disabled={uploading}
                onClick={() => setFile(null)}
              >Hủy</Button>
              <Button
                requestAction
                loading={uploading}
                disabled={pending || uploading}
                onClick={upload}
              >Cập nhật dữ liệu</Button>
            </div>
          </div>}
      </Dialog>
    </div>
  );
};
