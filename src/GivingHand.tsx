/** La palma va detrás de los tallos y el pulgar cierra el agarre por delante. */
export function Palm() {
  return (
    <g>
      <defs>
        <linearGradient id="skin" x2=".08" y2="1">
          <stop stopColor="#f5c69e"/>
          <stop offset=".38" stopColor="#e4a578"/>
          <stop offset=".8" stopColor="#c47a54"/>
          <stop offset="1" stopColor="#995139"/>
        </linearGradient>
        <linearGradient id="sleeve" x2="0" y2="1">
          <stop stopColor="#607da2"/>
          <stop offset=".22" stopColor="#38577e"/>
          <stop offset=".68" stopColor="#223959"/>
          <stop offset="1" stopColor="#121c35"/>
        </linearGradient>
        <linearGradient id="cuff" x2=".13" y2="1">
          <stop stopColor="#8ca6c3"/>
          <stop offset=".32" stopColor="#56749a"/>
          <stop offset="1" stopColor="#253955"/>
        </linearGradient>
      </defs>

      <path fill="url(#skin)" d="M596 393 C519 396 463 413 421 408
        L373 394 Q351 387 320 392 L246 403 Q208 407 214 445 L230 495
        Q236 522 271 525 L341 521 Q367 518 399 507 Q420 501 446 506 L595 532Z"/>
      <path d="M272 515 Q333 511 364 463 Q343 517 272 515 M404 506 Q467 487 535 500 L536 519Z"
        fill="#89432e" opacity=".28"/>
      <path d="M411 416 Q427 451 411 477 M420 426 L423 449 M442 479 Q480 458 509 456"
        fill="none" stroke="#a35d40" strokeWidth="2" strokeLinecap="round" opacity=".48"/>
      <path d="M445 423 l13 -6 M467 425 l10 -5 M476 414 l12 -4 M453 434 l9 -6 M489 430 l11 -6"
        fill="none" stroke="#713e30" strokeWidth="1.5" strokeLinecap="round" opacity=".45"/>

      <path fill="url(#sleeve)" d="M540 384 Q584 374 656 392 L2700 432 V586 L585 538 L530 520Z"/>
      <path fill="#132b49" d="M554 450 Q619 419 714 423 Q625 434 554 466 M559 477 L715 510 L566 499Z" opacity=".6"/>
      <path fill="url(#cuff)" stroke="#203858" strokeWidth="2"
        d="M487 391 L565 378 Q550 437 568 535 L488 522 Q472 454 487 391Z"/>
      <path d="M497 397 Q483 451 498 515 M555 386 Q541 442 558 526"
        fill="none" stroke="#c4d6e6" strokeOpacity=".55" strokeWidth="1.6" strokeDasharray="4 3"/>
      <path d="M485 396 L562 384 M487 514 L567 526" stroke="#a0b4ca" strokeWidth="3" opacity=".45"/>
    </g>
  )
}

const fingers = [
  [204, 414, 1],
  [203, 444, 1.08],
  [211, 475, 1],
  [229, 503, .82],
]

export function Grip() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {fingers.map(([x, y, scale]) => (
        <g key={y} transform={`translate(${x} ${y}) scale(${scale})`}>
          <path fill="url(#skin)" stroke="#995139" strokeWidth="1.2"
            d="M1 21 L2 9 Q4 2 15 -1 L42 -5 L68 -5 Q83 -4 84 8
              L83 15 Q81 23 70 24 L24 31 L10 29 Q2 27 1 21Z"/>
          <path d="M23 3 Q18 10 22 19 M28 4 L26 10 M48 1 Q43 9 47 16"
            fill="none" stroke="#a35939" strokeWidth="1.6" opacity=".65"/>
          <path d="M60 2 Q70 -1 77 2 L77 14 Q68 18 60 16 Q56 9 60 2Z"
            fill="#edb490" stroke="#be7855" strokeWidth="1.2"/>
        </g>
      ))}
      <path fill="url(#skin)" d="M431 409 Q403 408 374 394 Q353 387 332 398
        L291 412 Q275 417 278 432 Q281 448 300 449 L332 444
        C358 478 399 481 430 454Z"/>
      <path d="M280 435 Q286 454 332 444 Q353 475 390 472"
        fill="none" stroke="#8f4833" strokeWidth="2" opacity=".6"/>
      <path d="M286 421 Q292 415 305 414 Q313 421 310 433 Q299 438 288 436Z"
        fill="#efb896" stroke="#bd7655" strokeWidth="1.5"/>
      <path d="M323 411 Q330 417 330 427 M329 408 L335 417 M333 444 Q353 439 365 426"
        fill="none" stroke="#9d553b" strokeWidth="2" opacity=".65"/>
    </g>
  )
}
