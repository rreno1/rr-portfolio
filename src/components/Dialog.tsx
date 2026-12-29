import type { ComponentProps } from 'react';
import { X } from 'lucide-react';

export function Dialog(props: ComponentProps<'dialog'>) {
    return <dialog {...props} onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
    }} />;
}

export function DialogClose({ className, label }: { className: string; label: string }) {
    return (
        <button className={'center-icon dialog-close ' + className} type="button" aria-label={label}
            onClick={event => event.currentTarget.closest('dialog')?.close()}>
            <X size={20} aria-hidden="true" />
        </button>
    );
}
