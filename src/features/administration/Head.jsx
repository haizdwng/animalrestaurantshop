export default function Head({ title, sub, children }) {
  return (
    <header className='flex min-w-0 flex-wrap items-start justify-between gap-3'>
      <div className='min-w-0 flex-[1_1_12rem] space-y-1'>
        <h1 className='ui-heading wrap-break-word'>{title}</h1>
        {sub && <p className='ui-description wrap-break-word'>{sub}</p>}
      </div>
      {children && <div className='flex min-w-0 flex-wrap items-center gap-2'>{children}</div>}
    </header>
  );
};
