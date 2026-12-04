import { useId, useState } from 'react';
import { SearchInput } from '@/shared/components/ui';
import usePaginatedData from '@/shared/hooks/usePaginatedData';
import { nodeOptions, ownedLabel, inspectPath, leafPaths, nodePurchaseStatus, effectiveDisplay } from '@/features/shop/cartUtils';
import { searchText } from '@/features/shop/shopUtilities';
import PurchaseConditions from '@/features/shop/PurchaseConditions';
import Tile from '@/features/shop/Tile';

export default function ShopNodeSelector({ node, path = [], onChange, ancestors = [], accountLimit, now }) {
  const id = useId();
  const [query, setQuery] = useState('');
  const options = nodeOptions(node);
  const selected = options.find(child => child.key === path[0]);
  const needle = searchText(query);
  const visible = options.filter(child => searchText(`${child.name || ''} ${child.key}`).includes(needle));
  const { rows, pager } = usePaginatedData(visible, JSON.stringify([node?.key, needle]));
  if (!options.length) return null;

  return (
    <fieldset className='min-w-0 space-y-3 rounded-xl border border-line bg-bg p-3'>
      <legend className='px-1 text-xs font-bold'>{node.name || node.key} · Chọn một</legend>
      {selected && <p className='text-[11px] text-mute'>Đang chọn: <strong className='text-fg'>{selected.name || selected.key}</strong></p>}
      {options.length > 10 && <SearchInput label='Tìm lựa chọn' placeholder='Tìm theo tên hoặc mã…' value={query} onChange={setQuery} />}
      <div className='grid gap-2 md:grid-cols-2'>
        {rows.map(child => {
          const prefix = [...ancestors, node];
          const status = nodePurchaseStatus(child, accountLimit, now, prefix);
          const active = selected === child;
          const leaves = leafPaths(child);
          const childPath = leaves.find(candidate => !inspectPath([...prefix, ...candidate], accountLimit, now).error) || leaves[0] || [];
          const display = effectiveDisplay([...prefix, child]);
          return (
            <div key={child.key} className={`min-w-0 space-y-2 rounded-lg border p-2.5 ${active ? 'border-lime bg-lime/10' : 'border-line bg-panel hover:border-mute'}`}>
              <label className='flex min-w-0 cursor-pointer items-start gap-2'>
                <input type='radio' name={id} className='mt-1 size-4 shrink-0' checked={active} onChange={() => onChange([child.key, ...childPath.slice(1).map(part => part.key)])} />
                <Tile p={display} />
                <span className='min-w-0 flex-1'>
                  <span className='block wrap-break-word text-xs font-bold'>{child.name || child.key}</span>
                  {ownedLabel(child) && !(status.kind === 'owned' && child.owned === true) && <span className='mt-1 block wrap-break-word text-[11px] text-mute'>{ownedLabel(child)}{typeof child.owned === 'number' && display.unit ? ` ${display.unit}` : ''}</span>}
                  <span className={`mt-1 block text-[11px] ${status.kind === 'owned' ? 'text-ok' : status.kind === 'available' ? 'text-lime' : 'text-mute'}`}>{status.label}</span>
                </span>
              </label>
              <PurchaseConditions path={[...prefix, child]} onlyUnmet compact />
              {status.kind !== 'available' && status.kind !== 'owned' && status.kind !== 'conditions' && <span className='block wrap-break-word text-[11px] text-mute'>{status.message}</span>}
            </div>
          );
        })}
        {!rows.length && <p className='py-3 text-center text-xs text-mute md:col-span-2'>Không có lựa chọn phù hợp.</p>}
      </div>
      {visible.length > 10 && pager}
      {selected && nodeOptions(selected).length > 0 && <ShopNodeSelector key={selected.key} node={selected} path={path.slice(1)} ancestors={[...ancestors, node]} accountLimit={accountLimit} now={now} onChange={next => onChange([selected.key, ...next])} />}
    </fieldset>
  );
};
