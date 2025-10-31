import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Veenulaku Vindulu Chese."
}

export default function SongPage() {
  const teluguTitle = "వీనులకు విందులు చేసే"
  const englishTitle = "Veenulaku Vindulu Chese."
  const teluguLyrics = `
వీనులకు విందులు చేసే యేసయ్య సు చరిత్ర
వేగిరమే వినుటకు రారండి
ఓ సోదరులారా.. వేగిరమే వినుటకు రారండి
||వీనులకు||

రండి… విన రారండి
యేసయ్య ఎవరో తెలిసికొన రారండి (2)
నీ పాప భారమును తొలగించేది యేసయ్యేనండి
మోక్షానికి మార్గం చూపించేది యేసయ్యేనండి (2)
రండి…
||వీనులకు||

రండి… వచ్చి చూడండి
యేసయ్య చేసే కార్యములు చూడండి (2)
నీ వ్యాధి బాధలు తొలగించేది యేసయ్యేనండి
శాంతి సుఖములు కలిగించేది యేసయ్యేనండి (2)
రండి…
||వీనులకు||

సృష్టి కర్తను మరచావు నీవు
సృష్టిని నీవు పూజింప దగునా (2)
భూమ్యాకాశాలను సృష్టించింది యేసయ్యేనండి
నిను నూతన సృష్టిగా మార్చేది యేసయ్యేనండి (2)
రండి…
||వీనులకు||


వీనులకు విందులు చేసే యేసయ్య సు చరిత్ర
వేగిరమే వినుటకు రారండి
ఓ సోదరులారా.. వేగిరమే వినుటకు రారండి
||వీనులకు||

రండి… విన రారండి
యేసయ్య ఎవరో తెలిసికొన రారండి (2)
నీ పాప భారమును తొలగించేది యేసయ్యేనండి
మోక్షానికి మార్గం చూపించేది యేసయ్యేనండి (2)
రండి…
||వీనులకు||

రండి… వచ్చి చూడండి
యేసయ్య చేసే కార్యములు చూడండి (2)
నీ వ్యాధి బాధలు తొలగించేది యేసయ్యేనండి
శాంతి సుఖములు కలిగించేది యేసయ్యేనండి (2)
రండి…
||వీనులకు||

సృష్టి కర్తను మరచావు నీవు
సృష్టిని నీవు పూజింప దగునా (2)
భూమ్యాకాశాలను సృష్టించింది యేసయ్యేనండి
నిను నూతన సృష్టిగా మార్చేది యేసయ్యేనండి (2)
రండి…
||వీనులకు||


`
  const englishLyrics = `Veenulaku Vindulu Chese Yesayya Su Charithra
Vegirame Vinutaku Raarandi
O Sodarulaaraa.. Vegirame Vinutaku Raarandi
||Veenulaku||

Randi… Vina Raarandi
Yesayya Evaro Thelisikona Raarandi (2)
Nee Paapa Bhaaramunu Tholaginchedi Yesayyenandi
Mokshaaniki Maargam Choopinchedi Yesayyenandi (2)
Randi…
||Veenulaku||

Randi… Vachchi Choodandi
Yesayya Chese Kaaryamulu Choodandi (2)
Nee Vyaadhi Baadhalu Tholaginchedi Yesayyenandi
Shaanthi Sukhamulu Kaliginchedi Yesayyenandi (2)
Randi…
||Veenulaku||

Srushti Karthanu Marachaavu Neevu
Srushtini Neevu Poojimpa Dagunaa (2)
Bhoomyaakaashalanu Srushtinchindi Yesayyenandi
Ninu Noothana Srushtiga Maarchedi Yesayyenandi (2)
Randi…
||Veenulaku||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Veenulaku Vindulu Chese."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Veenulaku Vindulu Chese."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
