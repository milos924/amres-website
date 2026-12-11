import { englishServices } from "@/data/locales/en";
import { useLang } from "@/lib/i18n";

const missionActions = [
  "Истраживање и решавање конкретних инцидената у оквиру АМРЕС мреже",
  "Координација између АМРЕС корисника и помоћ при решавању њихових инцидената",
  "Подизање свести о ИКТ безбедности особа за технички контакт АМРЕС корисника и крајњих корисника",
  "Сарадња са CSIRT службама европских академских мрежа",
  "Праћење развоја и трендова у области ИКТ заштите",
];

const csirtUsers = [
  "АМРЕС корисници",
  "АМРЕС крајњи корисници",
  "све особе које пријављују инцидент или кршење правила прихватљивог коришћења АМРЕС мреже, почињене од стране АМРЕС крајњих корисника",
];

const csirtBoundaries = [
  "Домени: *.ac.rs, *.ак.срб",
  "Аутономни системи: AS13092, AS13303",
  "IPv4 адресни опсег: 147.91.0.0/16, 160.99.0.0/16, 91.187.128.0/19",
  "IPv6 адресни опсег: 2001:4170::/32",
];

const csirtRelations = [
  "Координација на решавању одређених инцидената у којима су укључени уређаји и/или корисници из граница деловања других CSIRT служби.",
  "Размена искустава и информација везаних за ИКТ безбедност и праћење развоја и трендова.",
  "Решавање захтева за достављање информација о одређеним корисницима, њиховим активностима, и сл. на захтев представника Министарства унутрашњих послова.",
];

export function CsirtOverviewContent() {
  const { lang } = useLang();
  const englishContent = englishServices.csirt?.content;
  if (lang === "en" && englishContent) {
    return <><h2>CSIRT</h2>{englishContent.map((section, index) => <section key={section.id ?? section.heading ?? index}>{section.heading && <h3>{section.heading}</h3>}{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.list && <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}</section>)}</>;
  }
  return (
    <>
      <h2>CSIRT</h2>
      <p>CSIRT (Computer Security Incident Response Team) је служба чији је главни задатак да реагује на инциденте везане за безбедност ИКТ инфраструктуре и система. CSIRT служба је састављена од експерата из области безбедности информационих технологија. Мисија АМРЕС CSIRT службе је подизање нивоа безбедности ИКТ инфраструктуре и система, ефикасно решавање конкретних безбедносних инцидената у оквиру мрежа АМРЕС-а и АМРЕС корисника, као и подизање свести о ИКТ безбедности код АМРЕС крајњих корисника.</p>
      <p>Остваривање CSIRT мисије спроводиће се кроз следеће правце деловања:</p>
      <ul>{missionActions.map((action) => <li key={action}>{action}</li>)}</ul>
      <h3>Корисници CSIRT службе и границе деловања</h3>
      <p>Корисници АМРЕС CSIRT службе су:</p>
      <ul>{csirtUsers.map((user) => <li key={user}>{user}</li>)}</ul>
      <p>АМРЕС CSIRT служба има одговорност да делује у следећим просторима:</p>
      <ul>{csirtBoundaries.map((boundary) => <li key={boundary}>{boundary}</li>)}</ul>
      <p>Уколико се покаже потреба или захтев, CSIRT служба у будућности може проширити своје границе деловања односно услуга и на друге кориснике.</p>
      <h3>Односи са другим CSIRT службама</h3>
      <p>Односи са другим CSIRT службама се огледају у следећим примерима:</p>
      <ul>{csirtRelations.map((relation) => <li key={relation}>{relation}</li>)}</ul>
    </>
  );
}

export function CsirtServicesContent() {
  const { lang } = useLang();
  if (lang === "en") return <CsirtServicesEnglish />;
  return (
    <>
      <h2>CSIRT сервиси</h2>
      <p>Сервиси које АМРЕС CSIRT служба пружа својим корисницима могу се поделити на:</p>
      <ul>
        <li><a href="#reaktivni_servisi">реактивне</a></li>
        <li><a href="#proaktivni_servisi">проактивне сервисе</a></li>
      </ul>

      <section id="reaktivni_servisi" className="scroll-mt-28">
        <h3>Реактивни сервиси</h3>
        <p>Реактивни сервиси представљају реакцију на неки догађај или реакцију на захтев, као што су реакција на ширење вируса, пријава на слање спам порука, реакција на лог податак или скенирање које је детектовано преко IDS (енг. Intrusion Detection System) уређаја или система за надгледање мрежног саобраћаја.</p>
        <p>Сервис подразумева примање, сортирање, категоризацију, анализу и одговор на пријаве инцидената. Реакције које могу уследити су:</p>
        <ul>
          <li>заштита система и мрежа који су угрожени</li>
          <li>проналажење решења и стратегије за избегавање инцидената</li>
          <li>провера остатка мреже од евентуалног ширења инцидента</li>
          <li>филтрирање саобраћаја</li>
          <li>опоравак система и инсталирање потребних софтверских додатака (енг. patch)</li>
          <li>креирање одређених процедура</li>
        </ul>
        <p>Под овим сервисом се могу разликовати следеће активности које ће АМРЕС CSIRT спроводити:</p>
        <ul>
          <li><strong>Анализа инцидената</strong> – прикупљање и прегледање свих доступних информација и доказа који су у вези са инцидентом. Сврха анализе је идентификација опсега инцидента, штете која је проузрокована, типа инцидента и могућих одговора на инцидент. У оквиру ове активности CSIRT ће покушати да реконструише и документује све догађаје који су довели до безбедносног инцидента. Са друге стране, АМРЕС CSIRT ће настојати да кроз анализу инцидента дође до његовог извора и идентификује програме, уређаје и особе које су одговорне за пријављени инцидент.</li>
          <li><strong>Реакција на инцидент</strong> – АМРЕС CSIRT служба ће пружити техничку помоћ и асистенцију својим корисницима који су угрожени или нападнути током инцидента како би се што пре сви системи оспособили. Асистенција корисницима се одвија преко телефона или имејла.</li>
          <li><strong>Координација међу учесницима у инциденту</strong> – АМРЕС CSIRT ће такође вршити координацију између својих корисника и екстерних институција или особа (на пример Интернет сервис провајдера) који су на било који начин укључени у инцидент. Координација укључује прикупљање контакт података, обавештавање свих учесника у инциденту, прикупљање одређених статистика или информација.</li>
        </ul>
        <p>Представља сервис ширења информације о неком безбедносном проблему (нападу, вирусу, црву, спам порукама, итд.) и укључује препоручену процедуру као реакцију на проблем. Аларм се шаље како би CSIRT корисници били обавештени и како би им се обезбедила препорука за заштиту или опоравак њихових система који су угрожени. Извор алармирања може бити сама CSIRT служба или АМРЕС корисник. Процес алармирања корисника обављаће се преко имејл комуникације или путем телефона, у зависности од тежине инцидента.</p>
        <p>Злонамерни програми представљају било који фајл или објекат на систему који може бити укључен у скенирање или нападање система и мрежа или за онеспособљавање безбедносних система. Злонамерни програми укључују: компјутерске вирусе, тројанце, црве (енг. worms), скрипте и програме за искоришћавање рањивости система или сличне програме и алате.</p>
        <p>Овај сервис подразумева примање информација о злонамерним програмима, њихову детекцију и анализу њиховог коришћења у случају напада, скенирања или других злонамерних радњи. У оквиру овог сервиса, АМРЕС CSIRT служба ће имати следеће задатке:</p>
        <ul>
          <li>детекцију злонамерних програма у мрежи под границом његовог деловања</li>
          <li>идентификацију детектованих злонамерних програма, анализу претње, развој стратегије и помоћ корисницима за његово сузбијање и уклањање</li>
          <li>праћење детекције и идентификације злонамерних програма на глобалном нивоу и обавештавање корисника преко CSIRT веб-страница</li>
          <li>препоруке по питању коришћења одређених софтвера за детекцију и уклањање злонамерних програма</li>
        </ul>
      </section>

      <section id="proaktivni_servisi" className="mt-10 scroll-mt-28">
        <h3>Проактивни сервиси</h3>
        <p>Проактивни сервиси треба да побољшају безбедност ИКТ инфраструктуре пре него што дође до било каквог инцидента. Главни циљ ових сервиса је избегавање безбедносних инцидената, односно смањивање њиховог броја и утицаја.</p>
        <p>У оквиру овог сервиса, АМРЕС CSIRT служба ће имати следеће задатке:</p>
        <ul>
          <li>праћење информација од стране различитих глобалних и регионалних безбедносних организација и других CSIRT тимова и преношење информација које би биле значајне за АМРЕС кориснике</li>
          <li>праћење информација које објављују произвођачи најчешће коришћених рачунарских оперативних система, софтвера и мрежних уређаја АМРЕС корисника, а које се тичу безбедности наведених система</li>
          <li>праћење информација о развоју нових безбедносних технологија, антивирусних софтвера, фајервол система (енг. firewall), IDS/IPS система (енг. Intrusion Detection System / Intrusion Prevention System), и сл.</li>
        </ul>
        <p>Овај сервис укључује обавештавање о сигурносним инцидентима, упозорења о могућим рањивостима система и безбедносне препоруке. Ова обавештења треба да информишу кориснике о примени нових безбедносних решења или правила, као и њиховом утицају, утврђеним рањивостима коришћених система од стране корисника или новим нападима детектованим у оквиру АМРЕС мреже.</p>
        <p>Информисање корисника од стране АМРЕС CSIRT службе биће изведено путем имејлинг листе која обухвата све АМРЕС кориснике.</p>
        <p>Овај сервис обухвата креирање препорука за безбедно конфигурисање и одржавање ИКТ инфраструктуре, мрежних уређаја, сервера и сервиса CSIRT корисника. АМРЕС CSIRT тим ће на основу креираних безбедносних препорука радити конфигурацију мрежних уређаја, сервера и сервиса у АМРЕС сервисним центрима. АМРЕС CSIRT ће наведене препоруке објавити на сајту и понудити саветодавну помоћ својим корисницима при имплементацији наведених препорука.</p>
        <p>АМРЕС CSIRT служба ће својим корисницима пружати саветодавну помоћ везану за ИКТ безбедност. Међу овим услугама могу бити препоруке или идентификација потреба за набавком, инсталирањем и обезбеђивањем нових система, мрежних уређаја или апликација. Овај сервис подразумева давање смерница и помоћи при развоју безбедносних правилника АМРЕС корисничких организација.</p>
        <p>АМРЕС CSIRT ће пружати сервис едукације својих корисника на пољу ИКТ безбедности кроз организацију <a href="/dogadjaji">семинара</a>. Потенцијални корисници овог сервиса су првенствено особе за технички контакт АМРЕС корисника. На едукацији и подизању свести крајњих корисника по питању ИКТ безбедности радиће се преко <a href="/institucije/csirt/dokumenti">CSIRT докумената</a>.</p>
      </section>
    </>
  );
}

function CsirtServicesEnglish() {
  return <>
    <h2>CSIRT services</h2>
    <p>The services provided by the AMRES CSIRT team are divided into:</p>
    <ul><li><a href="#reaktivni_servisi">Reactive services</a></li><li><a href="#proaktivni_servisi">Proactive services</a></li></ul>
    <section id="reaktivni_servisi" className="scroll-mt-28">
      <h3>Reactive services</h3>
      <p>Reactive services respond to an event or request, such as a virus outbreak, spam report, log entry or scan detected by an IDS (Intrusion Detection System) or network-monitoring system.</p>
      <p>The service receives, sorts, categorises and analyses incident reports, then responds as needed. Responses may include:</p>
      <ul><li>Protecting affected systems and networks.</li><li>Finding solutions and strategies to prevent further incidents.</li><li>Checking the rest of the network for signs that an incident has spread.</li><li>Filtering network traffic.</li><li>Restoring systems and installing required software patches.</li><li>Creating procedures.</li></ul>
      <p>Reactive work includes incident analysis, technical assistance to affected users, and coordination between AMRES users and external organisations involved in an incident. The team gathers evidence, assesses the incident's scope and impact, identifies its cause, and helps restore affected systems.</p>
      <p>AMRES CSIRT also issues alerts about security problems such as attacks, viruses, worms and spam, with recommended response procedures. Alerts are sent by email or telephone depending on severity.</p>
      <p>Malware includes files or objects that scan or attack systems and networks, disable security systems, or exploit vulnerabilities. The team receives malware reports, detects and analyses malicious activity, informs users, recommends detection and removal tools, and helps contain threats.</p>
    </section>
    <section id="proaktivni_servisi" className="mt-10 scroll-mt-28">
      <h3>Proactive services</h3>
      <p>Proactive services improve ICT security before an incident occurs. Their aim is to prevent incidents and reduce their number and impact.</p>
      <p>The AMRES CSIRT team monitors information from international and regional security organisations, other CSIRT teams, and vendors of operating systems, software and network equipment. It also follows developments in security technologies, antivirus software, firewalls, IDS and IPS systems.</p>
      <p>The team sends security incident alerts, warnings about possible vulnerabilities and security recommendations to AMRES users by email. These notices explain new security measures, known vulnerabilities and attacks detected on the AMRES network.</p>
      <p>AMRES CSIRT publishes guidance for securely configuring and maintaining ICT infrastructure, network devices, servers and services. It can advise AMRES users on implementing recommendations and developing their own security policies.</p>
      <p>The team provides ICT security advice and education, including seminars for technical contacts. It also helps raise end-user awareness through the <a href="/institucije/csirt/dokumenti">CSIRT documents</a>.</p>
    </section>
  </>;
}

const documents = [
  {
    href: "/dokumenti/institucije/csirt/csirt-dokumenti/preporuke_za_zastitu_i_koriscenje_lozinki.pdf",
    label: "Препоруке за заштиту и коришћење лозинки",
    description: "Лозинке представљају важан аспект заштите рачунара и рачунарских мрежа. Оне представљају основну заштиту корисничких налога у различитим сервисима (имејл, приступ рачунару, мрежи, итд). Циљ ових Препорука је да едукује кориснике у избору лозинки, њиховој заштити и фреквенцији њихових промена.",
  },
  {
    href: "/dokumenti/institucije/csirt/csirt-dokumenti/preporuke_bezbednosti_mreznih_uredjaja.pdf",
    label: "Препоруке безбедности мрежних уређаја",
    description: "Документ дефинише минималне безбедносне захтеве за све мрежне уређаје (рутере и свичеве) који су повезани на АМРЕС инфраструктуру. Такође, наведени су примери конфигурације мрежних уређаја за конкретне безбедносне захтеве у Препорукама са синтаксом Cisco конфигурационих команди. Препоруке би требало применити на све мрежне уређаје који се користе у продукционој мрежи АМРЕС корисника.",
  },
  {
    href: "/dokumenti/institucije/csirt/csirt-dokumenti/preporuke_bezbednosti_mreznih_servisa.pdf",
    label: "Препоруке безбедности мрежних сервиса",
    description: "Документ треба да дефинише препоруке заштите и безбедности мрежних инфраструктурних сервиса који треба да обезбеде сигурно функционисање рачунарске мреже. У документу су обрађени сервис за логовање системских порука (Syslog), сервис за синхронизацију времена (NTP) и сервис за надгледање и управљање уређајима (SNMP).",
  },
] as const;

export function CsirtDocumentsContent() {
  const { lang } = useLang();
  if (lang === "en") return <><h2>CSIRT documents</h2><p>The AMRES CSIRT team publishes documents for the Academic Network community with guidance for improving the security of ICT systems. Users should apply these recommendations throughout their networks. The CSIRT team also recommends that AMRES user institutions adopt similar recommendations or provisions in their security policies. The documents are intended for end users and technical contacts.</p><ul>{documents.map((document, index) => <li key={document.href}><a href={document.href} target="_blank" rel="noreferrer" className="font-semibold text-navy underline underline-offset-4 hover:text-signal-strong">{["Password protection and use recommendations", "Network device security recommendations", "Network service security recommendations"][index]}</a>{" – "}{["Guidance on choosing, protecting and changing passwords, an important safeguard for computer and network accounts.", "Defines minimum security requirements for routers and switches connected to the AMRES infrastructure, with Cisco configuration examples. Apply these recommendations to devices used in production networks.", "Recommendations for protecting network infrastructure services, including Syslog, NTP and SNMP."][index]}</li>)}</ul></>;
  return (
    <>
      <h2>CSIRT документи</h2>
      <p>АМРЕС CSIRT служба по потреби издаје документе намењене свим корисницима Академске мреже са смерницама за повећање целокупне безбедности ИКТ система у академском окружењу. Безбедносне препоруке се требају применити у мрежама свих АМРЕС корисника. АМРЕС CSIRT тим препоручује усвајање сличних препорука или одредби у правилник безбедности институција које су АМРЕС корисници. Препоруке безбедности су такође намењене или крајњим корисницима или особама за технички контакт АМРЕС корисника.</p>
      <ul>
        {documents.map((document) => (
          <li key={document.href}>
            <a href={document.href} target="_blank" rel="noreferrer" className="font-semibold text-navy underline underline-offset-4 hover:text-signal-strong">{document.label}</a>
            {" – "}{document.description}
          </li>
        ))}
      </ul>
    </>
  );
}

const incidentTypes = [
  "напади на мрежном слоју, одређени мрежни сервис или апликацију",
  "скенирање преко мреже",
  "напад за онеспособљавање сервиса (енг. DoS – Denial of Service)",
  "слање спам порука",
  "повреда ауторских права",
  "неовлашћени приступ или покушај неовлашћеног приступа",
  "деловање вируса, црва или тројанаца",
  "неовлашћено коришћење мрежних ресурса или рачунара",
  "уметање фишинг (енг. phishing) садржаја",
  "повреда правила прихватљивог коришћења",
];

export function CsirtIncidentContent() {
  const { lang } = useLang();
  if (lang === "en") return <><h2>Reporting security incidents</h2><p>AMRES users may be targeted by internet attacks. In such cases, the institution's technical contact should report the incident to the AMRES CSIRT team. Include as much relevant information as possible to help the team investigate and resolve the case. Please use the <a href="/dokumenti/institucije/csirt/csirt-dokumenti/amres_csirt_prijava_bezbednosnih_incidenata.doc" target="_blank" rel="noreferrer">Security Incident Report Form</a> for every report.</p><p>Send the completed form to <a href="mailto:csirt@amres.ac.rs">csirt@amres.ac.rs</a> or <a href="mailto:abuse@amres.ac.rs">abuse@amres.ac.rs</a>.</p><p>Reportable security incidents include:</p><ul>{["Attacks on a network layer, network service or application", "Network scanning", "Denial-of-service (DoS) attacks", "Sending spam", "Copyright infringement", "Unauthorised access or attempted unauthorised access", "Virus, worm or Trojan activity", "Unauthorised use of network resources or computers", "Insertion of phishing content", "Violation of the acceptable-use policy"].map((item) => <li key={item}>{item}</li>)}</ul></>;
  return (
    <>
      <h2>Пријава безбедносних инцидената</h2>
      <p>АМРЕС корисници могу постати жртве напада са Интернета и у том случају је неопходно да особа за технички контакт АМРЕС корисника пошаље пријаву безбедносног инцидента АМРЕС CSIRT служби. Веома је важно да пријава садржи што више релевантних података који могу помоћи АМРЕС CSIRT служби у даљем решавању случаја. Из поменутих разлога АМРЕС корисници би требало да користе <a href="/dokumenti/institucije/csirt/csirt-dokumenti/amres_csirt_prijava_bezbednosnih_incidenata.doc" target="_blank" rel="noreferrer">Формулар за пријаву безбедносног инцидента</a> приликом сваке пријаве.</p>
      <p>Попуњену пријаву треба послати на имејл адресу <a href="mailto:csirt@amres.ac.rs">csirt@amres.ac.rs</a> или <a href="mailto:abuse@amres.ac.rs">abuse@amres.ac.rs</a>.</p>
      <p>Безбедносни инциденти које је могуће пријавити обухватају следеће случајеве:</p>
      <ul>{incidentTypes.map((incident) => <li key={incident}>{incident}</li>)}</ul>
    </>
  );
}
