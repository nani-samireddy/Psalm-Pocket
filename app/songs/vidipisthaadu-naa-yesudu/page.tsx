import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Vidipisthaadu Naa Yesudu."
}

export default function SongPage() {
  const teluguTitle = "విడిపిస్తాడు నా యేసుడు"
  const englishTitle = "Vidipisthaadu Naa Yesudu."
  const teluguLyrics = `విడిపిస్తాడు నా యేసుడు
మరణపు లోయైనా నను విడువడూ (2)
మనసు ఓడిపోయిననూ
మనువు వాడిపోయిననూ (2)
నను ఎత్తుకొనీ…
నను ఎత్తుకొనీ కాలికి ధూలైన తగలక
||విడిపిస్తాడు||

ఆశలన్నీ క్షణికములో ఆవిరియై పోయినా
కంటిమీద కునుకేమో కన్నీళ్ళై పారినా (2)
తన కౌగిటిలో…
తన కౌగిటిలో హత్తుకొనీ నన్నాదరించి
||విడిపిస్తాడు||

ఎండమావులే స్నేహితులై ఓదర్పే కరువైనా
బండరాల్లే భాగ్యములై బ్రతుకు భారమైననూ (2)
తన కౌగిటిలో…
తన కౌగిటిలో హత్తుకొనీ నన్నాదరించి
||విడిపిస్తాడు||

కలలు అన్ని కల్లలై కలతలతో నిండిననూ
గాలి మేడలే ఆస్తులై శూన్యములే మిగిలిననూ (2)
తన కౌగిటిలో…
తన కౌగిటిలో హత్తుకొనీ నన్నాదరించి
||విడిపిస్తాడూ||


`
  const englishLyrics = `idipisthaadu Naa Yesudu
Maranapu Loyainaa Nanu Viduvadu (2)
Manasu Odipoyinanu
Manuvu Vaadipoyinanu (2)
Nanu Etthukoni…
Nanu Etthukoni Kaaliki Dhoolaina Thagalaka
||Vidipisthaadu||

Aashalanni Kshanikamulo Aaviriyai Poyinaa
Kanti Meeda Kunukemo Kanneellai Paarinaa (2)
Thana Kougitilo…
Thana Kougitilo Hatthukoni Nannaadarinchi
||Vidipisthaadu||

Endamaavule Snehithulai Odaarpe Karuvainaa
Banda Raalle Bhaagyamulai Brathuku Bhaaramainanu (2)
Thana Kougitilo…
Thana Kougitilo Hatthukoni Nannaadarinchi
||Vidipisthaadu||

Kalalu Anni Kallalai Kalathalatho Nindinanu
Gaali Medale Aasthulai Shoonyamule Migilinanu (2)
Thana Kougitilo…
Thana Kougitilo Hatthukoni Nannaadarinchi
||Vidipisthaadu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Vidipisthaadu Naa Yesudu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Vidipisthaadu Naa Yesudu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
