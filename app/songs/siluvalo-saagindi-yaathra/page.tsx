import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Siluvalo Saagindi Yaathra."
}

export default function SongPage() {
  const teluguTitle = "సిలువలో సాగింది యాత్ర"
  const englishTitle = "Siluvalo Saagindi Yaathra."
  const teluguLyrics = `సిలువలో సాగింది యాత్ర
కరుణామయుని దయగల పాత్ర (2)
ఇది ఎవరి కోసమో
ఈ జగతి కోసమే
ఈ జనుల కోసమే
||సిలువలో||

పాలు కారు దేహము పైన
పాపాత్ముల కొరడాలెన్నో (2)
నాట్యమాడినాయి నడి వీధిలో నిలిపాయి (2)
నోరు తెరువ లేదాయే ప్రేమ
బదులు పలుక లేదాయే ప్రేమ (2)
||ఇది ఎవరి||

వెనుక నుండి తన్నింది ఒకరు
తన ముందు నిలిచి నవ్వింది మరి ఒకరు (2)
గేలి చేసినారు పరిహాసమాడినారు (2)
నోరు తెరువ లేదాయే ప్రేమ
బదులు పలుక లేదాయే ప్రేమ (2)
||ఇది ఎవరి||


`
  const englishLyrics = `Siluvalo Saagindi Yaathra
Karunaamayuni Dayagala Paathra (2)
Idi Evari Kosamo
Ee Jagathi Kosame
Ee Janula Kosame
||Siluvalo||

Paalu Kaaru Dehamu Paina
Paapaathmula Koradaalenno (2)
Naatyamaadinaayi Nadi Veedhilo Nilipaayi (2)
Noru Theruva Ledaaye Prema
Badulu Paluka Ledaaye Prema (2)
||Idi Evari||

Venuka Nundi Thannindi Okaru
Thana Mundu Nilachi Navvindi Mari Okaru (2)
Geli Chesinaaru Parihaasamaadinaaru (2)
Noru Theruva Ledaaye Prema
Badulu Paluka Ledaaye Prema (2)
||Idi Evari||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Siluvalo Saagindi Yaathra."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Siluvalo Saagindi Yaathra."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
