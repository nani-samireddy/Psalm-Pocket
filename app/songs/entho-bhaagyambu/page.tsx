import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Entho Bhaagyambu."
}

export default function SongPage() {
  const teluguTitle = "ఎంతో భాగ్యంబు"
  const englishTitle = "Entho Bhaagyambu."
  const teluguLyrics = `ఎంతో భాగ్యంబు శ్రీ యేసు దొరికెను
మనకెంతో భాగ్యంబు
వింతైన తన మహిమనంత విడచి
మన కొరకై చింతలన్నియు బాపుటకెంతో దీనుడాయె
||ఎంతో||

పరలోకమును విడచి మనుజ కుమారుడవయ్యె
నరుల బాంధవుడయ్యా కరుణా సముద్రుండు
||ఎంతో||

బాలుడయ్య తన జనకుని – పని నెరిగిన వాడయ్యే
ఈ లోకపు జననీ జనకులకెంతో లోబడనే
||ఎంతో||

పెరిగెను జ్ఞానమందు – మరియు దేహ బలమందు
పరమేశుని దయయందు నరుల కనికరమందు
||ఎంతో||


`
  const englishLyrics = `Entho Bhaagyambu Shree Yesu Dorikenu
Manakentho Bhaagyambu
Vinthaina Thana Mahimanantha Vidachi
Mana Korakai Chinthalanniyu Baaputakentho Deenudaaye
||Entho||

Paralokamunu Vidachi Manuja Kumaarudavayye
Narula Baandhavudayyaa Karunaa Samudrundu
||Entho||

Baaludayya Thana Janakuni – Pani Nerigina Vaadayye
Ee Lokapu Jananee Janakulakentho Lobadane
||Entho||

Perigenu Gnaanamandu – Mariyu Deha Balamandu
Parameshuni Dayayandu Narula Kanikaramandu
||Entho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Entho Bhaagyambu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Entho Bhaagyambu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
