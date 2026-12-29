import React from 'react'

export function BrandMark({ light = false, size = 'md', showTag = false }) {
  const dims = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-10 w-10' : 'h-8 w-8'
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-[21px]'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dims} shrink-0`}
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="6"
          fill={light ? '#F7F2EB' : '#14294B'}
          fillOpacity={light ? '0.08' : '1'}
        />
        <rect
          x="0.5"
          y="0.5"
          width="35"
          height="35"
          rx="5.5"
          stroke={light ? 'rgba(247,242,235,0.22)' : 'rgba(20,41,75,0.12)'}
        />
        {/* Outer rail profile forming V */}
        <path
          d="M8.5 9.5L18 27L27.5 9.5"
          stroke={light ? '#F7F2EB' : '#F7F2EB'}
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        {/* Precision inner track / railway red accent */}
        <path
          d="M14 9.5L18 17.5L22 9.5"
          stroke="#B92142"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        {/* Sleeper baseline */}
        <line x1="7" y1="27" x2="29" y2="27" stroke="#B92142" strokeWidth="1.5" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display ${textSize} font-bold tracking-[-0.03em] ${
            light ? 'text-white' : 'text-[#14294B]'
          }`}
        >
          Vendra<span className="text-[#B92142]">IQ</span>
        </span>
        {showTag && (
          <span
            className={`mt-0.5 font-mono text-[9px] tracking-[0.18em] uppercase ${
              light ? 'text-white/55' : 'text-[#526075]'
            }`}
          >
            Rail Procurement
          </span>
        )}
      </span>
    </span>
  )
}
