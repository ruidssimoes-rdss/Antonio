// A scanned page for the Document Viewer demos: an invoice from Atlântico
// Pranchas, Maré's board supplier, drawn as a slightly turned A4 sheet on a
// grey ground, as a phone photo of paper looks. Fixed text, no outside names.

const lines = [
  ["Soft-top board 8'0", "6", "€210.00", "€1,260.00"],
  ["Soft-top board 7'0", "4", "€185.00", "€740.00"],
  ["Leash 8ft", "10", "€24.00", "€240.00"],
  ["Wax, cold water", "24", "€3.50", "€84.00"],
  ["Fin set, soft", "6", "€18.00", "€108.00"],
]

const ink = "var(--antonio-900)"

function ScanPage({ page = 1 }: { page?: 1 | 2 }) {
  return (
    <svg viewBox="0 0 595 842" role="img" aria-label={`Invoice AP-2026-118, page ${page}`} className="block size-full">
      <rect width="595" height="842" fill="var(--antonio-350)" />
      <g transform="rotate(-1.2 297 421)">
        <rect x="34" y="30" width="527" height="782" fill="var(--antonio-50)" />
        <g fill={ink} fontFamily="ui-monospace, monospace">
          <text x="70" y="90" fontSize="22" fontWeight="600">ATLÂNTICO PRANCHAS</text>
          <text x="70" y="110" fontSize="10">Rua do Mar 12, 2655 Ericeira</text>
          <text x="400" y="90" fontSize="14" fontWeight="600">INVOICE</text>
          <text x="400" y="110" fontSize="10">AP-2026-118</text>
          <text x="400" y="124" fontSize="10">3 Nov 2026</text>
          <text x="70" y="170" fontSize="10">BILL TO</text>
          <text x="70" y="186" fontSize="11">Maré Surf Lessons</text>
          <text x="70" y="200" fontSize="11">Av. da Praia 4, Peniche</text>
          {page === 1 ? (
            <>
              <line x1="70" y1="240" x2="525" y2="240" stroke={ink} strokeWidth="0.8" />
              <text x="70" y="256" fontSize="10">ITEM</text>
              <text x="330" y="256" fontSize="10">QTY</text>
              <text x="380" y="256" fontSize="10">PRICE</text>
              <text x="460" y="256" fontSize="10">TOTAL</text>
              <line x1="70" y1="264" x2="525" y2="264" stroke={ink} strokeWidth="0.8" />
              {lines.map(([item, qty, price, total], index) => (
                <g key={item} fontSize="11">
                  <text x="70" y={288 + index * 24}>{item}</text>
                  <text x="336" y={288 + index * 24}>{qty}</text>
                  <text x="380" y={288 + index * 24}>{price}</text>
                  <text x="460" y={288 + index * 24}>{total}</text>
                </g>
              ))}
              <line x1="330" y1="420" x2="525" y2="420" stroke={ink} strokeWidth="0.8" />
              <text x="330" y="442" fontSize="11">SUBTOTAL</text>
              <text x="460" y="442" fontSize="11">€2,432.00</text>
              <text x="330" y="462" fontSize="11">VAT 23%</text>
              <text x="460" y="462" fontSize="11">€559.36</text>
              <text x="330" y="490" fontSize="13" fontWeight="600">TOTAL</text>
              <text x="460" y="490" fontSize="13" fontWeight="600">€2,991.36</text>
              <rect x="300" y="610" width="190" height="80" rx="6" fill="none" stroke={ink} strokeWidth="2" opacity="0.7" transform="rotate(-8 395 650)" />
              <text x="322" y="660" fontSize="20" fill={ink} opacity="0.7" transform="rotate(-8 395 650)">PAID 6 NOV</text>
            </>
          ) : (
            <>
              <text x="70" y="270" fontSize="11">Terms: 14 days. Boards checked on delivery.</text>
              <text x="70" y="290" fontSize="11">Returns within 30 days, unused, in their bags.</text>
              <text x="70" y="760" fontSize="10">Page 2 of 2</text>
            </>
          )}
        </g>
      </g>
    </svg>
  )
}

export { ScanPage }
