import styles from "./about.module.css";

// Coordinates are in the supplied 1672 × 941 design. Keep the cut lines
// independent of each group's transform so props can move or be replaced.
const outlines = {
  neha: `M581 450 Q587 443 583 435 Q577 417 582 404 Q579 390 583 364
    Q582 354 592 351 L616 344 Q609 342 607 337 Q613 341 620 337
    C617 326 631 312 626 295 Q622 280 635 254
    C643 224 656 197 679 192 C708 180 735 196 749 227
    Q757 250 763 275 Q776 327 792 325 L785 328
    Q825 325 830 344 L839 376 Q867 406 853 433
    Q878 436 919 447 Q966 448 994 462 Q1041 486 1120 536 L1157 553
    Q1160 548 1171 553 L1190 560 Q1217 540 1225 561
    Q1246 571 1227 590 L1211 601 L1183 612 L1185 620
    Q1164 637 1137 644 Q1132 646 1127 621 L1121 611 L1120 588
    L1099 578 Q1023 559 1003 545 L1053 645 Q1072 675 1092 681
    Q1107 683 1119 693 Q1130 692 1135 698 Q1168 703 1170 723
    Q1177 733 1150 746 Q1127 760 1093 748 L1077 742 L1077 747
    L1043 745 L1038 726 Q1032 713 1036 692 L1018 666
    Q947 610 932 552 Q887 544 842 544 L806 542 Q794 547 735 541
    L704 540 Q667 539 664 551 L659 526 L648 490 Q616 537 535 494
    L514 485 L502 480 L473 461 Q464 458 472 446 L476 441 Q461 432 494 423
    Q501 422 530 435 Q545 438 569 447 Z`,
  cup: `M477 437 L480 432 L503 435 L503 437 L516 438 L516 442
    L519 443 L518 449 L515 449 L509 487 L504 501 Q498 506 474 500
    L475 444 L473 443 L474 439 Z`,
  handset: `M688 339 Q680 333 690 320 Q695 314 704 318 L712 314 L716 310
    L722 313 L726 336 L718 332 Q707 352 688 341 Z
    M731 290 Q728 268 738 264 Q751 260 758 274 L752 298
    L743 287 Q740 283 737 290 Z`,
  phone: `M550 736 L551 718 Q553 706 564 703 L565 689 Q570 684 577 688
    L580 697 L587 697 L592 680 Q598 673 602 681 L604 687 L614 690
    Q621 687 640 697 L655 710 L665 717 L666 737 Q664 743 652 743
    L557 743 Q550 742 550 736 Z`,
  coffee: `M433 735 L442 729 L457 725 L454 698 L451 696 L455 686
    Q470 679 494 685 L498 696 L495 699 L494 725 L508 722
    Q509 706 545 723 L535 752 L520 754 L492 754 L485 743 L470 742
    L467 757 L443 758 L437 739 Z`,
  books: `M467 769 L480 762 L477 756 L613 747 L651 755 L643 762 L645 768
    L623 785 H468 Z`,
};

function Piece({ name, box }: { name: keyof typeof outlines; box: [number, number, number, number] }) {
  const [x, y, width, height] = box;
  return (
    <g data-layer={name}>
      <clipPath id={`about-${name}`}><path d={outlines[name]} /></clipPath>
      <image href={`/about/${name}.webp`} x={x} y={y} width={width} height={height}
        mask={name === "neha" ? "url(#about-props)" : undefined}
        clipPath={`url(#about-${name})`} />
    </g>
  );
}

function SideTable() {
  return (
    <g data-layer="side-table">
      <defs>
        <linearGradient id="walnut">
          <stop stopColor="#60321e" /><stop offset=".25" stopColor="#c78048" />
          <stop offset=".74" stopColor="#935126" /><stop offset="1" stopColor="#4d260e" />
        </linearGradient>
        <linearGradient id="steel">
          <stop stopColor="#191411" /><stop offset=".32" stopColor="#58504b" />
          <stop offset=".5" stopColor="#221d1b" /><stop offset="1" stopColor="#0d0905" />
        </linearGradient>
      </defs>
      <g data-layer="table">
        <ellipse cx="563" cy="742" rx="64" ry="8" fill="#241a17" />
        <ellipse cx="563" cy="739" rx="63" ry="7" fill="url(#steel)" />
        <rect x="554" y="644" width="18" height="96" rx="5" fill="url(#steel)" />
        <path fill="url(#walnut)" d="M450 644v11a115 13 0 0 0 230 0v-11Z" />
        <ellipse cx="565" cy="644" rx="115" ry="14" fill="#a7663c" stroke="#d79261" />
        <ellipse cx="565" cy="646" rx="104" ry="10" fill="url(#floor-shadow)" />
      </g>
      <g transform="translate(25 -108)"><Piece name="coffee" box={[430,680,118,81]} /></g>
      <g transform="translate(9 -94)"><Piece name="phone" box={[548,672,121,74]} /></g>
    </g>
  );
}

// Continue the coiled cord from the edge of the sleeve to the phone base.
const coil = "c-10 4 9 5 5 0c-4 -3 -9 1 -9 6".repeat(17);

export default function AboutScene() {
  return (
    <svg className={styles.scene} data-reveal="scene" viewBox="415 168 840 632" role="img"
      aria-label="Neha Chauhan in a leather chair, taking a call with coffee in hand">
      <defs>
        <mask id="about-props" maskUnits="userSpaceOnUse" x="465" y="183" width="776" height="575">
          <rect x="465" y="183" width="776" height="575" fill="white" />
          <path d={outlines.cup} />
          <path d={outlines.handset} />
        </mask>
        <radialGradient id="floor-shadow">
          <stop stopColor="#341608" stopOpacity=".55" /><stop offset="1" stopColor="#401808" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g data-layer="shadows" fill="url(#floor-shadow)">
        <ellipse cx="823" cy="736" rx="420" ry="48" opacity=".53" />
        <g data-layer="seat-shadows">
          <ellipse cx="811" cy="752" rx="191" ry="11" />
          <ellipse cx="1102" cy="750" rx="95" ry="11" />
        </g>
        <ellipse cx="564" cy="762" rx="133" ry="23" />
      </g>
      <g className={styles.seated}>
        <image data-layer="chair" href="/about/chair.webp" x="611" y="320" width="406" height="444"
          preserveAspectRatio="none" />
        <ellipse data-layer="seat-shadow" cx="815" cy="543" rx="157" ry="28" fill="url(#floor-shadow)" />
        <g data-layer="portrait">
          <Piece name="neha" box={[465,183,776,575]} />
          <Piece name="cup" box={[465,422,60,86]} />
          <Piece name="handset" box={[680,255,84,96]} />
        </g>
      </g>
      <SideTable />
      <path data-layer="cord" d={`M643 492${coil}l2 6`} stroke="#407782" strokeWidth="2.3" fill="none" />
      <g transform="translate(12 -10)"><Piece name="books" box={[462,746,192,42]} /></g>
    </svg>
  );
}
