import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { IconArrowLeft, IconArrowRight, IconRefresh, IconSearch } from '@tabler/icons-react';
import { Button, Dialog, ErrorState, Field, JsonEditor, PagerSkeleton, SearchInput, Spinner, Tabs, toast, toastError } from '@/shared/components/ui';
import { PLAYER_TABS } from '@/features/administration/config';
import PlayerCard, { PlayerCardSkeleton } from '@/features/administration/PlayerCard';
import RecordCrypto from '@/features/administration/RecordCrypto';
import PlayerFriends from '@/features/administration/PlayerFriends';
import usePaginatedData from '@/shared/hooks/usePaginatedData';
import useRemoteResource from '@/shared/hooks/useRemoteResource';
import Head from '@/features/administration/Head';
import PlayerRow, { PlayerRowSkeleton } from '@/features/administration/PlayerRow';
import PlayerDialogs, { PlayerStarDialog, PlayerLikeDialog } from '@/features/administration/PlayerDialogs';
import * as api from '@/shared/library/api';
import { PAGE_SIZE } from '@/shared/configuration/pagination';

const PLAYER_SECTIONS = PLAYER_TABS.map(([key]) => key);

export default function AdminPlayers() {
  const navigate = useNavigate();
  const { openid, section } = useParams();
  const { data: list, setData, loading: listLoading, error: listError, reload } = useRemoteResource(async () => (await api.adminPlayers()).players, !openid);
  const [input, setInput] = useState(openid || '');
  const [player, setPlayer] = useState({ data: null, loading: Boolean(openid), error: '' });
  const [query, setQuery] = useState('');
  const [dialog, setDialog] = useState(null);
  const [busy, setBusy] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const requestId = useRef(0);
  const running = useRef(false);
  const currentSection = PLAYER_SECTIONS.includes(section) ? section : 'player';

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (list || []).filter((person) => !needle || [person.nickName, person.openid].some((value) => String(value || '').toLowerCase().includes(needle)));
  }, [list, query]);
  const { rows, pager } = usePaginatedData(shown, query);

  const loadPlayer = useCallback(async (id) => {
    if (!id) return;
    const request = ++requestId.current;
    setPlayer((previous) => ({ ...previous, loading: true, error: '' }));
    try {
      const response = await api.adminPlayer(id);
      if (request === requestId.current) setPlayer({ data: response.player ?? response, loading: false, error: '' });
    } catch (error) {
      if (request === requestId.current) setPlayer((previous) => ({ ...previous, loading: false, error: error.message }));
    };
  }, []);

  useEffect(() => {
    if (!openid) { setPlayer({ data: null, loading: false, error: '' }); setInput(''); return; }
    setInput(openid);
    if (section === 'player') loadPlayer(openid);
    else setPlayer({ data: null, loading: false, error: '' });
    return () => { requestId.current += 1; };
  }, [openid, section, loadPlayer]);

  useEffect(() => {
    if (!openid || PLAYER_SECTIONS.includes(section)) return;
    navigate(`/administrator/players/${encodeURIComponent(openid)}/player`, { replace: true });
  }, [openid, section, navigate]);

  const openPlayer = (id) => {
    const value = String(id || '').trim();
    if (!value) return;
    setInput(value);
    navigate(`/administrator/players/${encodeURIComponent(value)}/player`);
  };
  const go = (event) => { event.preventDefault(); openPlayer(input); };
  const run = async (task) => {
    if (running.current || api.getPendingRequestCount() > 0 || !dialog?.player) return;
    running.current = true;
    setBusy(true);
    try { await task(dialog.player.openid); setDialog(null); }
    catch (error) { toastError(error); }
    finally { running.current = false; setBusy(false); };
  };
  const addStar = (star) => run(async (id) => {
    const response = await api.adminAddPlayerStar(id, star);
    const add = (person) => ({ ...person, starSum: Number(person.starSum || 0) + star });
    setData((items) => (items || []).map((item) => item.openid === id ? add(item) : item));
    if (openid === id) setPlayer((current) => ({ ...current, data: current.data && add(current.data) }));
    toast(response.message || `Đã thêm ${star} sao`);
  });
  const addLike = (like) => run(async (id) => {
    const response = await api.adminAddPlayerLike(id, like);
    toast(response.message || `Đã thêm ${like} lượt thích`);
  });
  const savePlayer = ({ nickName, avatar }) => {
    if (!nickName && !avatar) return toast('Chưa có thay đổi nào', 'info');
    return run(async (id) => {
      if (nickName && nickName !== dialog.player.nickName) await api.adminEditPlayer(id, { nickName });
      if (avatar) await api.adminUpdatePlayerAvatar(id, avatar);
      const patch = { ...(nickName ? { nickName } : {}), ...(avatar ? { avatarUrl: avatar } : {}) };
      setData((items) => (items || []).map((item) => item.openid === id ? { ...item, ...patch } : item));
      if (openid === id) setPlayer((current) => ({ ...current, data: { ...current.data, ...patch } }));
      toast('Đã cập nhật người chơi');
    });
  };
  const selectSection = (next) => {
    if (openid && PLAYER_SECTIONS.includes(next)) navigate(`/administrator/players/${encodeURIComponent(openid)}/${next}`);
  };
  const dialogs = <>
    <PlayerDialogs player={dialog?.player} open={dialog?.kind} busy={busy} onClose={() => !busy && setDialog(null)} onSave={savePlayer} />
    <PlayerStarDialog player={dialog?.player} open={dialog?.kind} busy={busy} onClose={() => !busy && setDialog(null)} onSubmit={addStar} />
    <PlayerLikeDialog player={dialog?.player} open={dialog?.kind} busy={busy} onClose={() => !busy && setDialog(null)} onSubmit={addLike} />
  </>;

  if (!openid) return (
    <div className='space-y-4'>
      <Head title='Người chơi' sub={list ? `${list.length.toLocaleString('vi-VN')} người chơi` : 'Đang tải danh sách…'}>
        <Button size='sm' onClick={() => setManualOpen(true)} aria-label='Mở tra cứu người chơi'><IconSearch size={14} /> Mã người chơi</Button>
      </Head>
      <div className='ui-toolbar ui-panel flex min-w-0 flex-wrap items-center gap-2 p-2.5' role='group' aria-label='Công cụ người chơi'>
        <SearchInput label='Tìm người chơi' placeholder='Tên hoặc mã người chơi…' value={query} onChange={setQuery} className='min-w-0 flex-[1_1_12rem]' />
        <div className='min-w-0'>{!list && listLoading ? <PagerSkeleton /> : pager}</div>
        <Button variant='ghost' className='size-11! p-0!' onClick={reload} requestAction disabled={listLoading} aria-label='Làm mới' title='Làm mới'>{listLoading ? <Spinner size={17} /> : <IconRefresh size={17} />}</Button>
      </div>
      {list && listError && <p role='alert' className='ui-panel p-3 text-xs text-bad'>{listError}</p>}
      {!list && listLoading ? (
        <ul aria-busy='true' className='divide-y divide-line rounded-2xl border border-line bg-panel'>{Array.from({ length: PAGE_SIZE }, (_, index) => <PlayerRowSkeleton key={index} />)}</ul>
      ) : !list && listError ? <ErrorState message={listError} onRetry={reload} loading={listLoading} /> : shown.length ? (
        <ul aria-busy={listLoading} className='divide-y divide-line rounded-2xl border border-line bg-panel'>
          {rows.map((person, index) => <PlayerRow key={`${person.openid || 'player'}-${index}`} player={person} onAction={(kind) => kind === 'info' ? openPlayer(person.openid) : setDialog({ kind, player: person })} />)}
        </ul>
      ) : <p className='rounded-2xl border border-dashed border-line p-10 text-center text-xs text-mute'>{query ? 'Không tìm thấy người chơi phù hợp' : 'Chưa có người chơi nào'}</p>}
      <Dialog open={manualOpen} title='Xem thông tin theo mã người chơi' onClose={() => setManualOpen(false)}>
        <form data-local-submit onSubmit={(event) => { go(event); setManualOpen(false); }} className='space-y-4'>
          <Field label='Mã người chơi' placeholder='openid' autoFocus autoCapitalize='none' value={input} onChange={(event) => setInput(event.target.value)} />
          <Button type='submit' requestAction={false} className='w-full' disabled={!input.trim()}>Xem thông tin <IconArrowRight size={15} /></Button>
        </form>
      </Dialog>
      {dialogs}
    </div>
  );

  return (
    <div className='space-y-4'>
      <div className='space-y-2'>
        <div className='flex min-w-0 items-center gap-2'>
          <Button variant='ghost' className='size-11! shrink-0 p-0!' onClick={() => navigate('/administrator/players')} aria-label='Quay lại danh sách người chơi'><IconArrowLeft size={17} /></Button>
          <form data-local-submit onSubmit={go} className='flex min-w-0 flex-1 items-center gap-2'>
            <Field label={undefined} aria-label='Mã người chơi khác' className='min-w-0 flex-1' value={input} onChange={(event) => setInput(event.target.value)} placeholder='Mã người chơi khác…' />
            <Button type='submit' requestAction={false} className='shrink-0' disabled={!input.trim()} aria-label='Mở người chơi'><IconArrowRight size={17} /></Button>
          </form>
        </div>
        <Tabs value={currentSection} onChange={selectSection} tabs={PLAYER_TABS} />
      </div>
      {currentSection === 'player' && <>
        {player.error && <ErrorState message={player.error} onRetry={() => loadPlayer(openid)} loading={player.loading} />}
        {player.loading && !player.data ? <PlayerCardSkeleton /> : player.data ? <PlayerCard player={player.data} /> : !player.error && <PlayerCardSkeleton />}
      </>}
      {currentSection === 'friends' && <PlayerFriends openid={openid} />}
      {currentSection === 'record' && <div className='space-y-4'><div className='grid grid-cols-2 gap-1 rounded-lg border border-line bg-panel p-1'><RecordCrypto openid={openid} /></div><JsonEditor key={openid} deps={[openid]} load={async () => (await api.adminRecord(openid)).record} save={(value) => api.adminSaveRecord(openid, value)} /></div>}
      {dialogs}
    </div>
  );
};
