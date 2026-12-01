import { Component } from 'react';
import { Button, Skeleton } from '@/shared/components/ui';

export function PageLoading() {
  return (
    <div className='app-screen space-y-4' role='status' aria-busy='true' aria-label='Đang tải trang'>
      <Skeleton className='h-7 w-40' />
      <Skeleton className='h-10 w-full' />
      <div className='grid gap-3 sm:grid-cols-2'>
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className='ui-card flex gap-3 p-4'>
            <Skeleton className='size-12 shrink-0' />
            <div className='min-w-0 flex-1 space-y-3'>
              <Skeleton className='h-4 w-3/4' />
              <Skeleton className='h-3 w-1/2' />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default class RouteBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  };

  componentDidUpdate(previous) {
    if (previous.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false });
  };

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className='app-screen'>
        <div className='ui-card space-y-4 p-6 text-center'>
          <h2 className='ui-heading'>Không thể mở trang</h2>
          <p className='ui-description'>Hãy tải lại website hoặc chuyển sang một trang khác.</p>
          <Button onClick={() => window.location.reload()}>Tải lại website</Button>
        </div>
      </section>
    );
  };
};
