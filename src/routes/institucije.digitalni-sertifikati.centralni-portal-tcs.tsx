import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/institucije/digitalni-sertifikati/centralni-portal-tcs")({ component: Portal });

function Portal() {
  const { lang } = useLang();
  if (lang === "en") return <div className="prose-amres w-full max-w-none" lang="en">
    <h2>TCS central portal</h2>
    <p>The TCS certificate service is managed through the central <strong>HARICA portal</strong>:</p><ul><li><a href="https://cm.harica.gr/" target="_blank" rel="noreferrer">https://cm.harica.gr/</a></li></ul>
    <p>The portal is operated by HARICA and is used by AMRES users who participate in TCS. All administration, validation and TCS certificate requests are handled there.</p>
    <p>An organisation is the basic unit in the HARICA portal. It is a legal entity entitled to request and obtain TCS digital certificates. It may be a faculty using TCS or a separate project or organisational unit that is itself a legal entity. For example, if a university joins TCS, AMRES creates an organisation for it. If the university's TCS administrator is also the administrative contact for individual faculties, they can request separate organisations for faculties that join TCS directly; AMRES creates those organisations and delegates their management to the university administrator. An organisation must be a legal entity because validation checks its legal status.</p>
    <p>A TCS administrator may be assigned one or more organisations. AMRES creates and validates all organisations.</p>
    <p>The HARICA portal has the following roles:</p>
    <ul><li><strong>Regular user</strong> — a registered portal user associated with their institution based on the email domain. They have no extra privileges and can request certificates.</li><li><strong><em>Enterprise Manager</em></strong> — the highest-level portal administrator, with control over all organisations, certificates, domains and notifications. The Enterprise Manager requests new organisations and validates them, then assigns the <em>Enterprise Admin</em> role. AMRES acts as Enterprise Manager.</li><li><strong><em>Enterprise Admin</em></strong> — an administrator appointed by an Enterprise Manager or another Enterprise Admin to manage an organisation's certificates and administrators. They can appoint an <em>SSL &amp; S/MIME Approver</em>, request and validate domains, and request certificates requiring approval. They cannot create organisations or edit their general information.</li><li><strong><em>Enterprise Approver</em></strong> — an administrator with the <em>SSL and S/MIME Approver</em> role who reviews and approves SSL and S/MIME certificate requests for their organisation and can access all its certificates.</li></ul>
    <p>TCS administrators receive the <em>Enterprise Admin</em> role for their organisation. They must first register an account in the HARICA portal; the Enterprise Manager then assigns the role.</p>
    <p>To request digital certificates, an Enterprise Admin must:</p>
    <ol><li>On first sign-in, enable 2FA and check that their account has the <em>eduPersonEntitlement</em> attribute set to <em>urn:mace:amres.ac.rs:amres:entitlement:tcs:admin</em>.</li><li>Keep 2FA enabled; otherwise no role can be assigned to the account.</li><li>Optionally appoint other users in the organisation as Enterprise Admins or Enterprise Approvers.</li><li>Complete the domain creation and validation procedure.</li><li>Request certificates after the Enterprise Manager has validated the organisation and an Enterprise Admin has added and validated the domains.</li></ol>
    <p>All steps are explained in the <a href="/dokumenti/institucije/digitalni-sertifikati/tcs2025/Uputstvo_za_TCS_administratore.pdf">TCS Administrator Guide</a>.</p>
    <p>If you encounter a problem, contact us at <a href="mailto:tcs@amres.ac.rs">tcs@amres.ac.rs</a>. We can see portal user issues and may already know how to resolve them.</p>
  </div>;
  return (
    <div className="prose-amres w-full max-w-none">
      <h2>Централни портал TCS</h2>
      <p>Услуга издавања TCS сертификата се обавља преко централног <strong>HARICA портала</strong> који се налази на следећој веб-адреси:</p>
      <ul><li><a href="https://cm.harica.gr/" target="_blank" rel="noreferrer">https://cm.harica.gr/</a></li></ul>
      <p>Портал је под контролом HARICA провајдера и користе га само АМРЕС корисници, корисници TCS услуге. Преко портала се обављају све активности у вези са администрацијом, валидацијом и прибављањем TCS сертификата.</p>

      <p>Организација је основна јединица HARICA портала и представља правно лице које има право да захтева и прибавља TCS дигиталне сертификате. Организација може бити факултет који је корисник TCS услуге или посебан пројекат (организациона јединица) у оквиру факултета који има статус правног лица. На пример, ако се одређени Универзитет пријави као корисник TCS услуге, АМРЕС ће за потребе тог Универзитета направити посебну организацију. Уколико је TCS администратор Универзитета уједно и административни контакт за поједине факултете, TCS администратор Универзитета ће касније за сваки појединачни факултет захтевати креирање нове организације, уколико је одређени факултет директно пријављен као корисник TCS услуге, а АМРЕС ће за потребе тог факултета креирати посебну организацију и дати је на управљање TCS администратору Универзитета. Важно је напоменути да организација мора бити правно лице јер поступак валидације организације подразумева проверу правног лица.</p>

      <p>Једном TCS администратору може да буде делегирана једна или више организација. Све организације креира и валидира АМРЕС.</p>

      <p>HARICA портал разликује следеће улоге:</p>
      <ul>
        <li><strong>Обичан корисник</strong> – Корисник који је регистрован на HARICA порталу и препознат да припада својој институцији на основу домена своје имејл адресе. Нема додатне привилегије и може да захтева сертификате.</li>
        <li><strong><em>Enterprise Manager</em></strong> – Администратор највишег нивоа HARICA портала. Има контролу над свим организацијама, сертификатима, доменима и обавештењима свих организација. Шаље захтеве за додавање нових организација на портал и врши валидацију организација. <em>Enterprise Manager</em> додељује улогу <em>Enterprise Admin</em> администраторима. АМРЕС има улогу <em>Enterprise Manager</em> на порталу.</li>
        <li><strong><em>Enterprise Admin</em></strong> – Администратор коме је ту улогу доделио <em>Enterprise Manager</em> или други <em>Enterprise Admin</em>, ради управљања сертификатима и администраторима организације. Може да додели улогу <em>SSL &amp; S/MIME Approver</em> кориснику у оквиру своје организације. <em>Enterprise Admin</em> може да упути захтев за нове домене и да врши валидацију домена за своју организацију, али не може да креира нове организације нити да уређује опште податке организације, чак и ако му је делегирана контрола над њом. Такође може да захтева сертификате које <em>Enterprise Approver</em> мора да одобри.</li>
        <li><strong><em>Enterprise Approver</em></strong> – Администратор који има улогу <em>SSL and S/MIME Approver</em>. Утврђује и одобрава SSL и S/MIME захтеве за сертификатима у оквиру организације којој припада. Има приступ свим сертификатима у оквиру те организације.</li>
      </ul>

      <p>TCS администратори ће добити улогу <em>Enterprise Admin</em> у оквиру своје организације. Да би то постали, неопходно је да региструју налоге на HARICA порталу. Након регистрације, <em>Enterprise Manager</em> ће им доделити улогу <em>Enterprise Admin</em> у оквиру њихове организације.</p>

      <p>Како би <em>Enterprise Admin</em> имао могућност захтевања дигиталних сертификата, неопходно је да прође следеће кораке:</p>
      <ol>
        <li>Приликом првог пријављивања на портал потребно је одобрити 2FA аутентификацију и проверити да ли се у бази налази атрибут <em>eduPersonEntitlement</em> са дефинисаном вредношћу <em>urn:mace:amres.ac.rs:amres:entitlement:tcs:admin</em>.</li>
        <li>Омогућавање 2FA је обавезно јер без тога није могуће доделити било какву улогу корисничком налогу.</li>
        <li>Опционо: доделити и другим корисницима у оквиру исте организације улогу <em>Enterprise Admin</em> или <em>Enterprise Approver</em>.</li>
        <li>Проћи кроз процедуру креирања и валидације домена.</li>
        <li>Захтевати сертификате након што је организација валидирана од стране <em>Enterprise Manager</em> администратора и након што су домени креирани и валидирани од стране <em>Enterprise Admin</em> администратора.</li>
      </ol>

      <p>Сви кораци детаљно су објашњени у <a href="/dokumenti/institucije/digitalni-sertifikati/tcs2025/Uputstvo_za_TCS_administratore.pdf">Упутству за TCS администраторе</a>.</p>

      <p>Увек нас можете контактирати у случају проблема, пошто имамо увид у проблеме свих корисника портала и постоји могућност да је неко већ искусио исти проблем и да је решење познато. Пишите нам на адресу <a href="mailto:tcs@amres.ac.rs">tcs@amres.ac.rs</a>.</p>
    </div>
  );
}
