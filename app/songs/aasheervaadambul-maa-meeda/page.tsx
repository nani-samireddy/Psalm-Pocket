import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aasheervaadambul Maa Meeda."
}

export default function SongPage() {
  const teluguTitle = "ఆశీర్వాదంబుల్ మా మీద"
  const englishTitle = "Aasheervaadambul Maa Meeda."
  const teluguLyrics = `ఆశీర్వాదంబుల్ మా మీద
వర్షింపజేయు మీశ
ఆశతో నమ్మి యున్నాము
నీ సత్య వాగ్దత్తము
ఇమ్మాహి మీద
క్రుమ్మరించుము దేవా
క్రమ్మర ప్రేమ వర్షంబున్
గ్రుమ్మరించుము దేవా
ఓ దేవా పంపింపవయ్యా
నీ దీవెన ధారలన్
మా దాహమెల్లను బాపు
మాధుర్యమౌ వర్షమున్
|| ఇమ్మాహి ||

మా మీద కురియించు మీశ
ప్రేమ ప్రవాహంబులన్
సమస్త దేశంబు మీద
క్షామంబు పోనట్లుగన్
|| ఇమ్మాహి ||

ఈనాడే వర్షింపు మీశ
నీ నిండు దీవెనలన్
నీ నామమందున వేడి
సన్నుతి బ్రౌర్ధింతుము
|| ఇమ్మాహి ||


`
  const englishLyrics = `Aasheervaadambul Maa Meeda
Varshimpajeyu Meesha
Aashatho Nammi Yunnaamu
Nee Sathya Vaagdaththamu
Immaahi Meeda
Krummarinchumu Devaa
Krammara Prema Varshambun
Grummarinchumu Devaa
O Deva Pampimpavayyaa
Nee Deevena Dhaaralan
Maa Daahamellanu Baapu
Maadhuryamou Varshamun
|| Immaahi ||

Maa Meeda Kiriyinchu Meesha
Prema Pravaahambulan
Samastha Deshambu Meeda
Kshaamambu Ponatlugan
|| Immaahi ||

Eenaade Varshimpu Meesha
Nee Nindu Deevenalan
Nee Naamamanduna Vedi
Sannuthi Brourdhinthumu
|| Immaahi ||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aasheervaadambul Maa Meeda."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aasheervaadambul Maa Meeda."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
