import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kondalalo Konalalo."
}

export default function SongPage() {
  const teluguTitle = "కొండలలో కోనలలో"
  const englishTitle = "Kondalalo Konalalo."
  const teluguLyrics = `
కొండలలో కోనలలో
బేతలేము గ్రామములో
కనిపించె ప్రభు దూత
వినిపించేను శుభ వార్త
చెలరేగెనే ఆనందము
రక్షకుని రాకతో (2)
||కొండలలో||

కొరికేసే చలి గాలిలో
వణికించే నడి రేయిలో (2)
కాపరుల భయము తీర
పామరుల ముదము మీర (2)
దూతా గానము
శ్రావ్యా రాగము (2)
పరమ గీతము
||కొండలలో||

దావీదు పురమందున
పశువుల శాలయందున (2)
మన కొరకే రక్షకుండు
ఉదయించే పాలకుండు (2)
రండి వేగమే
రండి శీఘ్రమే (2)
తరలి వేగమే
||కొండలలో||



`
  const englishLyrics = `
Kondalalo Konalalo
Bethalemu Graamamulo
Kanipinche Prabhu Dootha
Vinipinchenu Shubha Vaartha
Chelaregene Aanandamu
Rakshakuni Raakatho (2)
||Kondalalo||

Korikese Chali Gaalilo
Vanikinche Nadi Reyilo (2)
Kaaparula Bhayamu Theera
Paamarula Mudamu Meera (2)
Doothaa Gaanamu
Shraavyaa Raagamu (2)
Parama Geethamu
||Kondalalo||

Daaveedu Puramanduna
Pashuvula Shaalayanduna (2)
Mana Korake Rakshakundu
Udayinche Paalakundu (2)
Randi Vegame
Randi Sheeghrame (2)
Tharali Vegame
||Kondalalo||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kondalalo Konalalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kondalalo Konalalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
