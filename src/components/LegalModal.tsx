import { X } from 'lucide-react';

interface LegalModalProps {
  page: 'av' | 'cookie' | null;
  onClose: () => void;
}

export default function LegalModal({ page, onClose }: LegalModalProps) {
  if (!page) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full sm:max-w-2xl max-h-[90vh] rounded-t-3xl sm:rounded-3xl shadow-lifted flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 shrink-0">
          <h2 className="text-base font-semibold text-stone-900">
            {page === 'av' ? 'Algemene Voorwaarden' : 'Cookiebeleid'}
          </h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-stone-100 text-stone-400 transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6 prose prose-sm max-w-none text-stone-600">
          {page === 'av' ? (
            <>
              <h3 className="text-stone-800">1. Identiteit</h3>
              <p>BBalanced is een eenmanszaak actief in de wellnesssector, gevestigd te Fazantenstraat 48, 9940 Evergem (België). Zaakvoerder: Gerda Everaert. E-mail: gerda@bbalanced.be. Tel: +32 479 64 65 52.</p>

              <h3 className="text-stone-800">2. Afspraken & Annulering</h3>
              <p>Afspraken worden vastgelegd via het online boekingsformulier of telefonisch. Annuleren is kosteloos tot minimaal 48 uur vóór de afspraak. Bij annulering binnen 48 uur wordt de behandeling volledig aangerekend.</p>

              <h3 className="text-stone-800">3. Betalingen</h3>
              <p>Betaling geschiedt contant of via overschrijving na de behandeling, tenzij anders overeengekomen. Prijzen zijn inclusief BTW.</p>

              <h3 className="text-stone-800">4. Gezondheid & Aansprakelijkheid</h3>
              <p>De massages en behandelingen aangeboden door BBalanced zijn geen medische behandelingen en vervangen geen medisch advies of therapie. Behandeling geschiedt volledig op eigen risico. Gelieve eventuele medische aandoeningen, zwangerschap of andere relevante gezondheidsinformatie vóór de behandeling te melden.</p>

              <h3 className="text-stone-800">5. Privacy</h3>
              <p>Persoonsgegevens worden vertrouwelijk behandeld en uitsluitend gebruikt voor de organisatie van afspraken en communicatie. Gegevens worden niet doorgegeven aan derden. Je hebt te allen tijde het recht op inzage, correctie of verwijdering van jouw gegevens via gerda@bbalanced.be.</p>

              <h3 className="text-stone-800">6. Toepasselijk recht</h3>
              <p>Deze voorwaarden zijn onderworpen aan het Belgisch recht. Bij geschillen is de rechtbank van het arrondissement Gent bevoegd.</p>
            </>
          ) : (
            <>
              <h3 className="text-stone-800">Wat zijn cookies?</h3>
              <p>Cookies zijn kleine tekstbestanden die op jouw apparaat worden opgeslagen wanneer je deze website bezoekt. Ze helpen de website beter te laten werken en geven ons inzicht in het gebruik ervan.</p>

              <h3 className="text-stone-800">Welke cookies gebruiken we?</h3>
              <p><strong>Functionele cookies:</strong> Noodzakelijk voor het correct functioneren van de website (sessies, formulieren). Deze kunnen niet worden uitgeschakeld.</p>
              <p><strong>Analytische cookies:</strong> Helpen ons begrijpen hoe bezoekers de website gebruiken (bv. welke pagina's het meest worden bezocht). Er worden geen persoonsgegevens bijgehouden.</p>

              <h3 className="text-stone-800">Wat we niet doen</h3>
              <p>We gebruiken geen tracking- of advertentiecookies. We geven geen gegevens door aan derden voor marketingdoeleinden.</p>

              <h3 className="text-stone-800">Beheer van cookies</h3>
              <p>Je kunt cookies uitschakelen via de instellingen van jouw browser. Let op: het uitschakelen van functionele cookies kan de werking van de website beïnvloeden.</p>

              <h3 className="text-stone-800">Contact</h3>
              <p>Vragen over ons cookiebeleid? Neem contact op via gerda@bbalanced.be.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
