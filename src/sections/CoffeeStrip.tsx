/// <reference types="vite/client" />

import { Coffee, Download } from 'lucide-react';
import { useRef, useState, type MouseEvent } from 'react';
import { Dialog, DialogClose } from '../components/Dialog';

const wallets = [
    { name: 'Maya', logo: 'maya-logo.svg', key: 'maya' },
    { name: 'MariBank', logo: 'maribank-logo.png', key: 'maribank' },
] as const;

type Wallet = (typeof wallets)[number];

export default function CoffeeStrip() {
    const dialog = useRef<HTMLDialogElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const [wallet, setWallet] = useState<Wallet>(wallets[0]);
    const qr = import.meta.env.BASE_URL + 'coffee/' + wallet.key + '-qr.png';

    function openWallet(event: MouseEvent<HTMLButtonElement>, selected: Wallet) {
        trigger.current = event.currentTarget;
        setWallet(selected);
        dialog.current?.showModal();
    }

    return (
        <div className="coffee-strip">
            <span className="coffee-label">
                <Coffee size={19} aria-hidden="true" />
                <span>Buy me a coffee</span>
            </span>
            <div className="coffee-wallets" aria-label="Coffee donation options">
                {wallets.map((option) => (
                    <button key={option.key} type="button" className="center-icon coffee-icon"
                        data-wallet={option.key} aria-label={`Show ${option.name} QR for ₱50`}
                        aria-haspopup="dialog" title={option.name} onClick={(event) => openWallet(event, option)}>
                        <img src={import.meta.env.BASE_URL + 'coffee/' + option.logo}
                            alt="" className="coffee-brand-logo" />
                    </button>
                ))}
            </div>
            <Dialog ref={dialog} className="coffee-dialog"
                aria-labelledby="coffee-dialog-title" aria-describedby="coffee-dialog-help"
                onClose={() => trigger.current?.focus({ preventScroll: true })}>
                <div className="coffee-dialog-body">
                    <DialogClose className="coffee-close" label="Close QR code" />
                    <h3 id="coffee-dialog-title">{wallet.name} · ₱50</h3>
                    <img src={qr} alt={`${wallet.name} QR code to send ₱50`} width="280" height="280" />
                    <p id="coffee-dialog-help">
                        Scan in a QR Ph app, or save the QR to open it from your phone’s gallery if your app supports it.
                    </p>
                    <a className="coffee-save" href={qr} download={`${wallet.key}-coffee-qr.png`}>
                        <Download size={17} aria-hidden="true" /> Save QR
                    </a>
                </div>
            </Dialog>
        </div>
    );
}
