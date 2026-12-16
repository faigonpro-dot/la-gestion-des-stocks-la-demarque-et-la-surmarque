import React from 'react';
import { ProductIllustrationType } from '../types/stock';

interface ProductIllustrationProps {
  type: ProductIllustrationType;
  className?: string;
}

export const ProductIllustration: React.FC<ProductIllustrationProps> = ({
  type,
  className = 'w-16 h-16',
}) => {
  switch (type) {
    /* -------------------- PARFUMS & BEAUTÉ -------------------- */
    case 'eyeshadow':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#F1F5F9" />
          <circle cx="38" cy="44" r="18" fill="#1E293B" />
          <circle cx="38" cy="44" r="13" fill="#1D4ED8" />
          <ellipse cx="55" cy="26" rx="10" ry="7" fill="#334155" />
          <circle cx="60" cy="56" r="3" fill="#1E3A8A" />
          <circle cx="65" cy="50" r="2" fill="#1D4ED8" />
          <circle cx="54" cy="61" r="2.2" fill="#1E40AF" />
        </svg>
      );
    case 'perfume-zoe':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#F8FAFC" />
          <rect x="33" y="14" width="14" height="9" rx="2" fill="#CBD5E1" />
          <rect x="36" y="23" width="8" height="5" fill="#94A3B8" />
          <ellipse cx="40" cy="47" rx="16" ry="19" fill="#E0F2FE" stroke="#64748B" strokeWidth="2" />
          <ellipse cx="40" cy="52" rx="12" ry="11" fill="#BAE6FD" />
          <rect x="31" y="42" width="18" height="9" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
        </svg>
      );
    case 'lipstick':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FDF2F8" />
          <rect x="16" y="36" width="24" height="16" rx="2" fill="#334155" />
          <rect x="38" y="38" width="8" height="12" fill="#CBD5E1" />
          <path d="M46 39 L56 39 L59 44 L46 49 Z" fill="#DB2777" />
          <path d="M58 53 L68 48 L66 57 L57 58 Z" fill="#BE185D" />
        </svg>
      );
    case 'perfume-storm':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#F1F5F9" />
          <rect x="14" y="28" width="32" height="32" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          <rect x="36" y="22" width="26" height="36" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="44" y="14" width="10" height="8" rx="1.5" fill="#94A3B8" />
          <rect x="40" y="32" width="18" height="14" rx="2" fill="#F8FAFC" />
        </svg>
      );
    case 'capsules':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FEFCE8" />
          {[18, 34, 50].map((x) => (
            <g key={x}>
              <rect x={x - 6} y="24" width="16" height="6" rx="1.5" fill="#94A3B8" />
              <rect x={x - 5} y="30" width="14" height="32" rx="2" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
              <rect x={x - 3} y="37" width="10" height="14" rx="1" fill="#FDE047" />
            </g>
          ))}
        </svg>
      );
    case 'cream-jar':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#F5F3FF" />
          <rect x="20" y="24" width="40" height="10" rx="3" fill="#A78BFA" />
          <rect x="18" y="34" width="44" height="28" rx="6" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.8" />
          <rect x="26" y="42" width="28" height="12" rx="2" fill="#EDE9FE" />
        </svg>
      );
    case 'mascara':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#F8FAFC" />
          <rect x="20" y="24" width="14" height="40" rx="3" fill="#0F172A" />
          <rect x="23" y="16" width="8" height="8" rx="1.5" fill="#D4AF37" />
          <rect x="46" y="40" width="12" height="24" rx="3" fill="#1E293B" />
          <line x1="52" y1="22" x2="52" y2="40" stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="52" cy="19" rx="3.5" ry="6" fill="#0F172A" />
        </svg>
      );
    case 'nail-polish':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FFF1F2" />
          <rect x="33" y="14" width="14" height="20" rx="2" fill="#1E293B" />
          <path d="M24 34 L56 34 L58 62 Q58 66 52 66 L28 66 Q22 66 22 62 Z" fill="#FB7185" stroke="#E11D48" strokeWidth="1.5" />
          <rect x="30" y="44" width="20" height="10" rx="2" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );

    /* -------------------- ÉPICERIE & BOISSONS -------------------- */
    case 'jam-jar':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FEF2F2" />
          <rect x="24" y="18" width="32" height="9" rx="3" fill="#DC2626" />
          <rect x="20" y="27" width="40" height="36" rx="7" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <rect x="26" y="37" width="28" height="16" rx="3" fill="#FFFBEB" />
          <circle cx="40" cy="45" r="4" fill="#DC2626" />
        </svg>
      );
    case 'chocolate':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FEF3C7" />
          <rect x="20" y="14" width="40" height="52" rx="4" fill="#78350F" stroke="#451A03" strokeWidth="1.5" />
          <rect x="20" y="34" width="40" height="32" rx="4" fill="#D97706" />
          <rect x="25" y="19" width="13" height="11" rx="1.5" fill="#92400E" />
          <rect x="42" y="19" width="13" height="11" rx="1.5" fill="#92400E" />
          <rect x="26" y="42" width="28" height="14" rx="2" fill="#FFFBEB" />
        </svg>
      );
    case 'olive-oil':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#ECFDF5" />
          <rect x="35" y="12" width="10" height="10" rx="2" fill="#B45309" />
          <path d="M35 22 L45 22 L52 34 L52 64 Q52 67 48 67 L32 67 Q28 67 28 64 L28 34 Z" fill="#84CC16" stroke="#3F6212" strokeWidth="1.5" />
          <rect x="31" y="42" width="18" height="15" rx="2" fill="#FEFCE8" />
        </svg>
      );
    case 'coffee':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#F5F5F4" />
          <rect x="22" y="18" width="36" height="46" rx="4" fill="#44403C" stroke="#1C1917" strokeWidth="1.5" />
          <rect x="22" y="18" width="36" height="8" rx="2" fill="#78716C" />
          <rect x="27" y="34" width="26" height="18" rx="2" fill="#FEF3C7" />
          <ellipse cx="40" cy="43" rx="6" ry="4" fill="#78350F" />
        </svg>
      );
    case 'juice':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FFF7ED" />
          <rect x="34" y="12" width="12" height="7" rx="1.5" fill="#EA580C" />
          <path d="M26 24 L40 17 L54 24 L54 64 L26 64 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="1.5" />
          <rect x="30" y="35" width="20" height="16" rx="2" fill="#FFFFFF" />
          <circle cx="40" cy="43" r="5" fill="#F97316" />
        </svg>
      );
    case 'biscuits':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FEFCE8" />
          <rect x="16" y="22" width="48" height="36" rx="5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
          <rect x="22" y="28" width="36" height="24" rx="3" fill="#FFFBEB" />
          <circle cx="33" cy="40" r="6" fill="#D97706" />
          <circle cx="47" cy="40" r="6" fill="#D97706" />
        </svg>
      );
    case 'honey':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FEFCE8" />
          <rect x="25" y="18" width="30" height="9" rx="3" fill="#92400E" />
          <rect x="20" y="27" width="40" height="36" rx="10" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
          <rect x="27" y="38" width="26" height="14" rx="2" fill="#FFFFFF" />
        </svg>
      );

    /* -------------------- PRÊT-À-PORTER & ACCESSOIRES -------------------- */
    case 'tshirt':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#EFF6FF" />
          <path d="M25 18 L33 18 Q40 24 47 18 L55 18 L66 30 L57 38 L53 34 L53 62 L27 62 L27 34 L23 38 L14 30 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.5" />
        </svg>
      );
    case 'sweater':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#F1F5F9" />
          <path d="M26 18 L34 18 L40 27 L46 18 L54 18 L66 34 L62 56 L54 55 L53 38 L53 62 L27 62 L27 38 L26 55 L18 56 L14 34 Z" fill="#475569" stroke="#1E293B" strokeWidth="1.5" />
        </svg>
      );
    case 'jeans':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#EFF6FF" />
          <path d="M24 16 L56 16 L58 64 L44 64 L40 38 L36 64 L22 64 Z" fill="#1E40AF" stroke="#1E3A8A" strokeWidth="1.5" />
          <line x1="25" y1="22" x2="55" y2="22" stroke="#93C5FD" strokeWidth="1.5" />
        </svg>
      );
    case 'belt':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FEF3C7" />
          <ellipse cx="40" cy="40" rx="22" ry="15" fill="none" stroke="#78350F" strokeWidth="8" />
          <rect x="29" y="48" width="16" height="12" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
        </svg>
      );
    case 'scarf':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FDF2F8" />
          <path d="M22 24 Q40 16 58 24 Q60 36 46 38 L52 62 L40 62 L38 40 L30 62 L20 62 L28 38 Q20 34 22 24 Z" fill="#EC4899" stroke="#BE185D" strokeWidth="1.5" />
        </svg>
      );
    case 'socks':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#F1F5F9" />
          <path d="M25 18 L37 18 L37 44 L48 52 Q52 56 48 61 Q44 64 38 60 L25 49 Z" fill="#6366F1" stroke="#4338CA" strokeWidth="1.5" />
          <path d="M41 18 L53 18 L53 42 L61 48 Q64 52 60 56 Q56 58 51 54 L41 45 Z" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
        </svg>
      );
    case 'cap':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#ECFDF5" />
          <path d="M18 46 Q18 24 40 24 Q60 24 60 46 Z" fill="#059669" stroke="#065F46" strokeWidth="1.5" />
          <path d="M36 46 L68 48 Q66 54 52 53 L34 50 Z" fill="#047857" />
        </svg>
      );

    /* -------------------- HYGIÈNE & PARAPHARMACIE -------------------- */
    case 'shower-gel':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#ECFEFF" />
          <rect x="33" y="14" width="14" height="8" rx="2" fill="#0891B2" />
          <rect x="24" y="22" width="32" height="44" rx="8" fill="#22D3EE" stroke="#0E7490" strokeWidth="1.5" />
          <rect x="29" y="34" width="22" height="18" rx="3" fill="#FFFFFF" />
        </svg>
      );
    case 'shampoo':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#F0FDF4" />
          <rect x="34" y="13" width="12" height="9" rx="2" fill="#16A34A" />
          <path d="M26 24 L54 24 L51 64 L29 64 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.5" />
          <rect x="31" y="34" width="18" height="16" rx="2" fill="#FFFFFF" />
        </svg>
      );
    case 'toothpaste':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#EFF6FF" />
          <rect x="14" y="33" width="44" height="16" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
          <rect x="58" y="36" width="8" height="10" rx="1.5" fill="#2563EB" />
          <rect x="22" y="37" width="24" height="8" rx="1.5" fill="#38BDF8" />
        </svg>
      );
    case 'deodorant':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#F5F3FF" />
          <rect x="30" y="16" width="20" height="14" rx="6" fill="#C4B5FD" />
          <rect x="27" y="28" width="26" height="36" rx="6" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="32" y="38" width="16" height="14" rx="2" fill="#DDD6FE" />
        </svg>
      );
    case 'hand-cream':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FFFBEB" />
          <path d="M28 16 L52 16 L47 56 L33 56 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
          <rect x="35" y="56" width="10" height="8" rx="1.5" fill="#B45309" />
          <rect x="33" y="28" width="14" height="14" rx="2" fill="#FFFFFF" />
        </svg>
      );
    case 'lip-balm':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FFF1F2" />
          <rect x="33" y="18" width="14" height="16" rx="3" fill="#FDA4AF" />
          <rect x="32" y="34" width="16" height="30" rx="3" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.5" />
          <rect x="32" y="45" width="16" height="6" fill="#FB7185" />
        </svg>
      );
    case 'soap':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="12" fill="#FEF3C7" />
          <rect x="18" y="26" width="44" height="28" rx="12" fill="#FCD34D" stroke="#B45309" strokeWidth="1.5" />
          <rect x="26" y="33" width="28" height="14" rx="6" fill="#FEF3C7" />
        </svg>
      );
  }
};

export const LipstickShadeVisual: React.FC<{ color: string; qty: number }> = ({
  color,
  qty,
}) => {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg viewBox="0 0 40 64" className="w-9 h-14" aria-hidden="true">
        <rect x="13" y="34" width="14" height="24" rx="2" fill="#1E293B" />
        <rect x="15" y="26" width="10" height="8" fill="#CBD5E1" />
        <path d="M16 26 L16 12 Q20 6 24 14 L24 26 Z" fill={color} />
      </svg>
      <span className="font-mono-tabular text-xs font-semibold text-slate-700">
        {qty} unité{qty > 1 ? 's' : ''}
      </span>
    </div>
  );
};
