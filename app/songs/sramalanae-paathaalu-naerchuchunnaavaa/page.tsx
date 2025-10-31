import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sramalanae paathaalu naerchuchunnaavaa"
}

export default function SongPage() {
  const teluguTitle = "శ్రమలనే పాఠాలు నేర్చుచున్నావా"
  const englishTitle = "Sramalanae paathaalu naerchuchunnaavaa"
  const teluguLyrics = `శ్రమలనే పాఠాలు నేర్చుచున్నావా తండ్రి నీ చిత్తముకై నేను బ్రతకాలని

1. ఎంత శ్రమనైనను అనుభవిస్తానయ్యా కడిగి కడిగి కడిగి నన్ను శుద్ధి చేయవా

2. ఎంత వేదనైనను వేదనపడతానయ్యా మలచి మలచి మలచి నన్ను మార్చి వేయవా

3. ఎంత భాదనైనను భరించదలిచానయ్యా నలిపి నలిపి నలిపి నన్ను నయము చేయవా

4. ఎంత రోగమైనను రోధించదలిచానయ్యా వెదకి వెదకి వెదకి నాలో కలుపు తీయవా
`
  const englishLyrics = `Sramalanae paathaalu naerchuchunnaavaa tamdri nee chittamukai naenu bratakaalani

1. Emta sramanainanu anubhavistaanayyaa kadigi kadigi kadigi nannu suddhi chaeyavaa

2. Emta vaedanainanu vaedanapadataanayyaa malachi malachi malachi nannu maarchi vaeyavaa

3. Emta bhaadanainanu bharimchadalichaanayyaa nalipi nalipi nalipi nannu nayamu chaeyavaa

4. Emta rogamainanu rodhimchadalichaanayyaa vedaki vedaki vedaki naalo kalupu teeyavaa
`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sramalanae paathaalu naerchuchunnaavaa"} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sramalanae paathaalu naerchuchunnaavaa"}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
