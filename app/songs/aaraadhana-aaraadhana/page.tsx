import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aaraadhana Aaraadhana."
}

export default function SongPage() {
  const teluguTitle = "ఆరాధన ఆరాధన (చెల్లించెదము)"
  const englishTitle = "Aaraadhana Aaraadhana."
  const teluguLyrics = `ఆరాధన… ఆరాధన…
ఆరాధన… ఆరాధన…
ఆరాధన యోగ్యునికి
ఆరాధనను చెల్లించెదము
సర్వము ఎరిగిన సర్వేశ్వరునికి
సర్వ సంపదలు కురిపించు వానికి
సత్య మార్గములో నడిపించు వానికి
ఆరాధన చెల్లించెదము
||ఆరాధన||

చీకు చింతలు చుట్టూ ముట్టిన
బ్రతుకు గుండె బరువై పోయిన
ఆదరించి ఓదార్చే వానికి
ఆరాధన చెల్లించెదము
||ఆరాధన||

ఆత్మ ఫలములు ఫలించుటకు
ఆత్మ వారములు కురిపించువానికి
ఆత్మ అభిషేకం దయచేయువానికి
ఆరాధన చెల్లించెదము
||ఆరాధన||

మార్గము నేనే సత్యము నేనే
జీవము నేనే అని పలికిన యేసు
తండ్రీ కుమారా పరిశుద్ధాత్మకు
ఆరాధన చెల్లించెదము
||ఆరాధన||


`
  const englishLyrics = `Aaraadhana… Aaraadhana…
Aaraadhana… Aaraadhana…
Aaraadhana Yogyuniki
Aaraadhananu Chellinchedamu
Sarvamu Erigina Sarveshvaruniki
Sarva Sampadalu Kuripinchu Vaaniki
Sathya Maargamulo Nadipinchu Vaaniki
Aaraadhana Chellinchedamu
||Aaraadhana||

Cheeku Chinthalu Chuttu Muttina
Brathuku Gunde Baruvai Poyina
Aadarinchi Odaarche Vaaniki
Aaraadhana Chellinchedamu
||Aaraadhana||

Aathma Phalamulu Phalinchutaku
Aathma Varamulu Kuripinchuvaaniki
Aathma Abhishekam Dayacheyuvaaniki
Aaraadhana Chellinchedamu
||Aaraadhana||

Maargamu Nene Sathyamu Nene
Jeevamu Nene Ani Palikina Yesu
Thandree Kumaara Parishuddhaathmaku
Aaraadhana Chellinchedamu
||Aaraadhana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aaraadhana Aaraadhana."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aaraadhana Aaraadhana."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
