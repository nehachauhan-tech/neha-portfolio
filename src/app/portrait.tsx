// The viewBox and paths are in pixels of the original, losslessly cropped photo.
// Keep the face, glasses, hands and posture from the approved artwork.
export default function Portrait() {
  return (
    <svg viewBox="0 0 420 556" width="100%" height="100%" aria-hidden="true">
      <defs>
        <clipPath id="person-outline">
          <path d="M164 249 Q166 244 173 235 Q172 216 181 208
            Q174 199 184 185 Q172 189 171 205 Q169 195 175 188
            Q165 194 175 184 C185 176 200 149 196 130
            C187 110 188 85 193 66 C199 39 209 15 229 14
            C271 -8 295 25 315 79 Q327 116 350 126
            Q378 139 383 152 Q385 156 376 148 Q396 171 402 202
            Q407 227 411 249 C413 267 406 275 408 288
            C409 307 393 321 379 331 L374 336 L374 363
            Q379 384 368 399 C312 410 240 442 209 448
            Q218 462 231 468 L249 478 Q254 482 244 497
            L232 519 Q231 535 198 550 Q174 555 177 542
            L182 516 L175 498 L173 489 Q173 508 165 508
            Q154 507 171 482 L170 476 Q146 477 132 480
            C117 482 86 443 73 433
            C52 414 16 398 11 373 C0 338 20 307 69 321
            L150 284 Z M170 489 Q160 506 165 505 Q169 504 170 489 Z"/>
        </clipPath>
        <clipPath id="laptop-outline">
          <path d="M34 239 Q32 232 39 233 L184 250 Q191 251 193 257
            L216 317 L229 317 L218 333 L245 335 L270 332 L263 341
            L228 359 Q225 361 219 359 L77 332 Q71 331 69 323 Z"/>
        </clipPath>
      </defs>
      <image href="/hero/neha.webp" width="420" height="556" clipPath="url(#person-outline)" />
      <image href="/hero/neha.webp" width="420" height="556" clipPath="url(#laptop-outline)" />
    </svg>
  );
}
