import { Award, Heart, Users } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const CREDENTIALS = [
  { year: '1990–2020', title: 'Psychiatrisch zorgkundige', org: '30 jaar begeleidingswerk' },
  { year: '2015', title: 'Relaxatietherapeut', org: 'Centrum Open Mind' },
  { year: '2016', title: 'Massagetherapeut', org: 'Centrum voor Avondonderwijs' },
  { year: '2018', title: 'Amanae-practitioner', org: 'Opleiding bij Eric Lipin' },
  { year: '2019', title: 'EFT-practitioner', org: 'Tapping Institute' },
  { year: '2020', title: 'MER-practitioner', org: 'Ketu Bo' },
];

const VALUES = [
  {
    icon: Heart,
    title: 'Heel de persoon',
    desc: 'Ik werk niet met symptomen, maar met de mens achter de klacht — lichaam en geest samen.',
  },
  {
    icon: Users,
    title: 'Veilige ruimte',
    desc: 'In een sessie bij mij voel je je volledig gezien en gehoord, zonder oordeel.',
  },
  {
    icon: Award,
    title: 'Diepgaande ervaring',
    desc: 'Meer dan 30 jaar ervaring in psychiatrie en lichaamswerk vormen de basis van mijn werk.',
  },
];

export default function OverMij() {
  const ref = useReveal();
  const ref2 = useReveal();

  return (
    <section id="over-mij" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div ref={ref} className="reveal order-2 lg:order-1">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-sage-600 bg-sage-50 px-4 py-1.5 rounded-full mb-4">
              Over Mij
            </span>
            <h2 className="section-heading mb-6">
              Mijn persoonlijke<br />
              <span className="text-sage-600">transformatie</span>
            </h2>

            <div className="space-y-4 text-stone-600 text-sm leading-relaxed">
              <p>
                Hallo, ik ben Gerda. Gedurende 30 jaar werkte ik in de psychiatrie, waar ik mensen begeleidde
                via gesprekken. Maar ik bleef een ontbrekende schakel voelen: de verbinding
                tussen het hoofd en het lichaam.
              </p>
              <p>
                Die zoektocht leidde me door verschillende opleidingen in relaxatietherapie,
                massage en ademwerk — totdat ik Amanae ontdekte. Emotioneel Transformerend
                Lichaamswerk dat me letterlijk van binnenuit bevrijdde.
              </p>
              <p>
                Vandaag begeleid ik mensen vanuit die combinatie van jarenlange klinische
                ervaring én de diepgang van lichaamswerk. Ik heb een intuïtief vermogen
                ontwikkeld om te voelen wat er speelt — en dat vermogen zet ik volledig in
                ten dienste van jou.
              </p>
            </div>

            <blockquote className="mt-8 pl-5 border-l-4 border-sage-400">
              <p className="text-stone-700 italic text-base leading-relaxed">
                "Ik geloof dat het lichaam alles weet. Het houdt bij wat de geest niet kon
                dragen. Mijn taak is om dat samen met jou voorzichtig te ontrafelen."
              </p>
              <cite className="mt-2 block text-xs text-stone-400 not-italic">— Gerda Everaert</cite>
            </blockquote>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {VALUES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="text-center">
                  <div className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center mx-auto mb-2">
                    <Icon size={18} className="text-sage-600" />
                  </div>
                  <div className="text-xs font-semibold text-stone-800 mb-1">{title}</div>
                  <div className="text-xs text-stone-500 leading-relaxed">{desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <div className="relative rounded-3xl overflow-hidden shadow-lifted">
              <img
                src="/Gerda_BBalanced_Google_2.jpg"
                alt="Gerda Everaert — BBalanced"
                className="w-full h-80 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/30 to-transparent" />
            </div>

            <div ref={ref2} className="reveal bg-cream-100 rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-stone-700 mb-4 uppercase tracking-wider">
                Opleidingen &amp; Certificaten
              </h3>
              <div className="space-y-3">
                {CREDENTIALS.map((c) => (
                  <div key={c.title} className="flex gap-4 items-start">
                    <span className="text-xs text-sage-600 font-medium w-20 shrink-0 pt-0.5">
                      {c.year}
                    </span>
                    <div>
                      <div className="text-sm font-medium text-stone-800">{c.title}</div>
                      <div className="text-xs text-stone-400">{c.org}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
