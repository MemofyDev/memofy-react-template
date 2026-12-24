import {Button} from '@astryxdesign/core/Button';
import {Center} from '@astryxdesign/core/Center';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {Component, type ErrorInfo, type ReactNode} from 'react';

/** Menahan error render agar tidak menjadi layar kosong. */
export class ErrorBoundary extends Component<{children: ReactNode}, {hasError: boolean}> {
  state = {hasError: false};

  static getDerivedStateFromError() {
    return {hasError: true};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Sambungkan ke layanan pelaporan error di sini.
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <Center axis="both" padding={6} minHeight="100%">
        <EmptyState
          title="Terjadi kesalahan"
          description="Halaman ini gagal ditampilkan. Muat ulang untuk mencoba lagi."
          actions={<Button label="Muat ulang" variant="primary" onClick={() => location.reload()} />}
        />
      </Center>
    );
  }
}
