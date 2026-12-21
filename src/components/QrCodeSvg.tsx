import React, { useMemo } from 'react';
import { buildDemoQrMatrix } from '../utils/qr';

interface QrCodeSvgProps {
  token: string;
  size?: number;
  redeemed?: boolean;
  scanning?: boolean;
}

export const QrCodeSvg: React.FC<QrCodeSvgProps> = ({
  token,
  size = 180,
  redeemed = false,
  scanning = false,
}) => {
  const matrix = useMemo(() => buildDemoQrMatrix(token), [token]);
  const cells = matrix.length;

  return (
    <div className="relative inline-flex items-center justify-center overflow-hidden rounded-2xl border border-[#E9E9EB] bg-white p-4 shadow-sm">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${cells} ${cells}`}
        role="img"
        aria-label={`Demo QR pass for ${token}`}
        className={redeemed ? 'opacity-30 grayscale transition-opacity' : 'transition-opacity'}
      >
        <rect width={cells} height={cells} fill="#FFFFFF" />
        {matrix.map((row, r) =>
          row.map((filled, c) =>
            filled ? (
              <rect
                key={`${r}-${c}`}
                x={c}
                y={r}
                width={0.92}
                height={0.92}
                rx={0.14}
                fill="#282C3F"
              />
            ) : null
          )
        )}
      </svg>

      {scanning && !redeemed && (
        <div
          aria-hidden="true"
          className="animate-mp-qr-scan pointer-events-none absolute inset-x-3 top-4 h-0.5 rounded-full bg-gradient-to-r from-transparent via-[#FC8019] to-transparent shadow-[0_0_10px_#FC8019]"
        />
      )}

      {redeemed && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="rounded-lg border-2 border-[#267E3E] bg-white/95 px-3 py-1 text-xs font-extrabold tracking-wider text-[#267E3E] uppercase shadow">
            Redeemed
          </span>
        </div>
      )}
    </div>
  );
};
