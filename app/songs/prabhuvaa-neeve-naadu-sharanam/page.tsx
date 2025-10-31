import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Prabhuvaa Neeve Naadu Sharanam."
}

export default function SongPage() {
  const teluguTitle = "ప్రభువా నీవే నాదు శరణం"
  const englishTitle = "Prabhuvaa Neeve Naadu Sharanam."
  const teluguLyrics = `ప్రభువా నీవే నాదు శరణం
ఆశ్రయించితి నీ చరణములే (2)
అపవాది క్రియలందు బంధీనైతిన్
కృప చూపి నను విముక్తుని చేయుమా
విపరీతి గతి పొందియుంటిన్
నీదు ముక్తి ప్రభావింపనిమ్ము
||ప్రభువా||

మరణ ఛాయలు నాపై బ్రమ్ముకొనెను
కరుణించి నీ దివ్య కాంతి నిమ్ము
చెదరిన నీదు ప్రతి రూపం
నాపై సరి చేసి ముద్రించు దేవా
నీ న్యాయ విధులన్ని భంగ పరచి
గాయపరచితి నేను అపరాధిని
పరితాపమును పొందుచుంటి
నాదు పాపము క్షమియించు దేవా
||ప్రభువా||

పాప భారము తొడ అరుదించితి
సేద తీర్చుము శాంతి జలములతో
నీ ప్రేమ రుధిర శ్రవంతి
శాప భారము తొలగించు దేవా
||ప్రభువా||

శరణం యేసు చరణం (4)
||ప్రభువా||


`
  const englishLyrics = `Prabhuvaa Neeve Naadu Sharanam
Aashrayinchithi Nee Charanamule (2)
Apavaadi Kriyalandu Bandheenaithin
Krupa Choopi Nanu Vimukthuni Cheyumaa
Vipareethi Gathi Pondiyuntin
Needu Mukthi Prabhaavimpanimmu
||Prabhuvaa||

Marana Chaayalu Naapai Bramuukonenu
Karuninchi Nee Divya Kaanthi Nimmu
Chedarina Needu Prathi Roopam
Naapai Sari Chesi Mudrinchu Devaa
Nee Nyaaya Vidhulanni Bhanga Parachi
Gaayaparachithi Nenu Aparaadhini
Parithaapamunu Ponduchunti
Naadu Paapamu Kshamiyinchi Devaa
||Prabhuvaa||

Paapa Bhaaramu Thoda Arudinchithi
Seda Theerchumu Shaanthi Jalamulatho
Nee Prema Rudhira Shravanthi
Shaapa Bhaaramu Tholaginchu Devaa
||Prabhuvaa||

Sharanam Yesu Charanam (4)
||Prabhuvaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Prabhuvaa Neeve Naadu Sharanam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Prabhuvaa Neeve Naadu Sharanam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
