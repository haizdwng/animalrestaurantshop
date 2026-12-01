import { nodeOptions, ownedLabel, inspectPath, leafPaths, nodePurchaseStatus } from '@/features/shop/cartUtils';

export default function ShopNodeSelector({ node, path = [], onChange, ancestors = [], accountLimit, now }) {
  const options = nodeOptions(node);
  if (!options.length) return null;
  const selected = options.find(child => child.key === path[0]);

  return (
    <div className='min-w-0 space-y-2 rounded-xl border border-line bg-bg p-3'>
      <label className='block text-xs font-bold'>{node.name || node.key}</label>
      <div className='grid gap-2 sm:grid-cols-2'>
        {options.map(child => {
          const status = nodePurchaseStatus(child, accountLimit, now, [...ancestors, node]);
          const active = selected === child;

          return (
            <button
              key={child.key}
              type='button'
              aria-pressed={active}
              onClick={() => onChange([
                child.key,
                ...(leafPaths(child).find(p => !inspectPath([...ancestors, node, ...p], accountLimit, now).error) || leafPaths(child)[0] || []).slice(1).map(n => n.key)
              ])}
              className={`min-w-0 rounded-lg border p-2.5 text-left ${active ? 'border-lime bg-lime/10' : 'border-line bg-panel'}`}
            >
              <span className='block wrap-break-word text-xs font-bold'>{child.name || child.key}</span>
              {ownedLabel(child) && !(status.kind === 'owned' && child.owned === true) && <span className='mt-1 block wrap-break-word text-[11px] text-mute'>
                {ownedLabel(child)}
                {typeof child.owned === 'number' && child.unit ? ` ${child.unit}` : ''}
              </span>}
              {status.kind !== 'available' && <span className={`mt-1 block text-[10px] ${status.kind === 'owned' ? 'text-ok' : 'text-mute'}`}>
                {status.label}
              </span>}
            </button>
          );
        })}
      </div>
      {selected && <ShopNodeSelector
        node={selected}
        path={path.slice(1)}
        ancestors={[...ancestors, node]}
        accountLimit={accountLimit}
        now={now}
        onChange={next => onChange([selected.key, ...next])}
      />}
    </div>
  );
};