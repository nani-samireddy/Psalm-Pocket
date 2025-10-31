import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Devaa Nee Saakshigaa."
}

export default function SongPage() {
  const teluguTitle = "దేవా నీ సాక్షిగా"
  const englishTitle = "Devaa Nee Saakshigaa."
  const teluguLyrics = `
దేవా నీ సాక్షిగా నేనుండుట
ఈ మంటికి భాగ్యము (2)
జాలిగా మానుజాళికై
కలువరిలోని ఆ యాగము
చాటెద ప్రతి స్థలమందు
నా తుది శ్వాస ఆగే వరకు
||దేవా||

నాలాంటి నర మాత్రుని చేరుట
నీ వంటి పరిశుద్ధునికేలనో (2)
ఏ మేధావికి విధితమే కాదిది
కేవలం నీ కృపే దీనికాధారము
ఈ సంకల్పమే నా సౌభాగ్యమే
నా బ్రతుకంత కొనియాడుట
||దేవా||

నా ఊహకందని మేలుతో
నా గుండె నిండింది ప్రేమతో (2)
నా కన్నీటిని మార్చి పన్నీరుగా
నాట్యము చేయు అనుభవమిచ్చావుగా
ఈ శుభవార్తను చాటు సందేశము
నేను ఎలుగెత్తి ప్రకటించెద
||దేవా||



`
  const englishLyrics = `
Devaa Nee Saakshigaa Nenunduta
Ee Mantiki Bhaagyamu (2)
Jaaligaa Manujaalikai
Kaluvariloni Aa Yaagamu
Chaateda Prathi Sthalamandu
Naa Thudi Shwaasa Aage Varaku
||Devaa||

Naalaanti Nara Maathruni Cheruta
Nee Vanti Parishuddhunikelano (2)
Ae Medhaaviki Vidhithame Kaadidi
Kevalam Nee Krupe Deenikaadhaaramu
Ee Sankalpame Naa Soubhaagyame
Naa Brathukantha Koniyaaduta
||Devaa||

Naa Oohakandani Melutho
Naa Gunde Nindindi Prematho (2)
Naa Kanneetini Maarchi Panneerugaa
Naatyamu Cheyu Anubhavamichchaavugaa
Ee Shubhavaarthanu Chaatu Sandeshamu
Nenu Elugetthi Prakatincheda
||Devaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Devaa Nee Saakshigaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Devaa Nee Saakshigaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
