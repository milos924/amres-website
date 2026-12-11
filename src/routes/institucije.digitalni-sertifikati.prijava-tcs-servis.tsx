import { createFileRoute } from "@tanstack/react-router";

import { AppLink } from "@/components/site/AppLink";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/institucije/digitalni-sertifikati/prijava-tcs-servis")({ component: Registration });

function Registration() {
  const { lang } = useLang();
  if (lang === "en") return <div className="prose-amres w-full max-w-none" lang="en">
    <h2>Registration for the TCS certificate service and organisation enrolment in the SCM portal</h2>
    <p>AMRES users with an officially registered domain under ac.rs, edu.rs or gov.rs are eligible to use TCS.</p>
    <ul><li>If an AMRES user is eligible for an ac.rs domain but is not registered for TCS, its administrative contact can request registration through the <a href="http://registar.ac.rs/" target="_blank" rel="noreferrer">Register</a> portal.</li><li>If an AMRES user is eligible for edu.rs or gov.rs but is not registered for TCS, its administrative contact can email <a href="mailto:tcs@amres.ac.rs">tcs@amres.ac.rs</a> with proof that the institution's official domain is registered under the relevant domain.</li></ul>
    <p>Registration requires a completed, signed and certified <a href="/dokumenti/institucije/digitalni-sertifikati/Saglasnost_TCS.doc">consent form for the TCS certificate service</a>. It contains statements in Serbian and English confirming that the AMRES user has read the service terms and conditions.</p>
    <p>AMRES users already registered for TCS when the new HARICA portal was introduced do not need to repeat the registration procedure above.</p>
    <p>To enrol in the new HARICA portal, each registered AMRES user must appoint at least two administrators responsible for TCS (TCS administrators). Each TCS administrator must have:</p>
    <ul><li>An AMRES administrator account in the AMRES Admin database hosted by AMRES; or</li><li>An employee account with the institution's Identity Provider, registered in the iAMRES Identity Federation and joined to the <em>eduGAIN</em> interfederation.</li><li>The <em>eduPersonEntitlement</em> attribute set to <em>urn:mace:amres.ac.rs:amres:entitlement:tcs:admin</em>.</li></ul>
    <p>AMRES creates and validates all organisations in the portal. TCS administrators add all domains except the primary domain, which is already added, and validate each domain.</p>
    <p><strong>Important:</strong></p><ul><li>The domain in a TCS administrator's email address must match an official domain registered to the organisation in the portal. This domain is used to associate the administrator's account with the organisation.</li><li>To change an existing TCS administrator's privileges or status, email <a href="mailto:tcs@amres.ac.rs">tcs@amres.ac.rs</a>.</li></ul>
    <p>AMRES users registering for TCS should follow the <a href="/dokumenti/institucije/digitalni-sertifikati/tcs2025/Uputstvo_za_registraciju_za_TCS_uslugu.pdf">guide to TCS registration and organisation enrolment in the HARICA portal</a>.</p>
    <p>The TCS user registration and portal access procedure is as follows:</p>
    <ol><li>The TCS administrator emails <a href="mailto:tcs@amres.ac.rs">tcs@amres.ac.rs</a> to request TCS access and provide the email address for portal notifications.</li><li>The administrator creates an account in the AMRES Admin database or with the institution's Identity Provider, which must be registered in iAMRES and joined to <em>eduGAIN</em>.</li><li>The administrator authenticates and creates an account in the HARICA portal.</li><li>The administrator enables two-factor authentication (2FA).</li><li>AMRES creates the organisation and sets its notification email. The administrator tells AMRES when their account is ready, and AMRES assigns its administrative privileges.</li><li>The administrator adds and validates the domains.</li><li>Certificates can be requested after both the organisation and domains have been validated.</li></ol>
    <p>More information about the <AppLink href={{ to: "/institucije/digitalni-sertifikati/centralni-portal-tcs" }} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">HARICA portal organisation</AppLink> is available on a separate page.</p>
    <h3>Organisation validation</h3><p>Organisation validation is the process by which HARICA checks the accuracy of the organisation information entered in the portal.</p>
    <p>Under TCS, server and client certificates are issued with the following validation level:</p><ul><li><strong>Organisation Validation (OV)</strong> — standard organisation validation.</li></ul>
    <p>OV certificates are <em>SSL</em> certificates that include verified general information about the certificate owner's organisation.</p>
    <p>HARICA performs OV validation in accordance with <a href="https://cabforum.org/" target="_blank" rel="noreferrer">CA/Browser Forum</a> recommendations. It checks organisation details against recognised third-party databases not owned by an NREN (AMRES in this case) or by the institution using TCS.</p>
    <p>For AMRES users, AMRES performs OV validation by checking and providing evidence from the Serbian <a href="https://www.purs.gov.rs/pib.html" target="_blank" rel="noreferrer">Tax Identification Number (PIB) register</a>.</p><p>OV validation is renewed every two years and managed by AMRES.</p>
  </div>;
  return (
    <div className="prose-amres w-full max-w-none">
      <h2>Регистрација за коришћење услуге издавања TCS сертификата и пријава организације за SCM портал</h2>
      <p>Право коришћења TCS услуге имају АМРЕС корисници који имају регистрован званичан домен у оквиру „ac.rs“, „edu.rs“ и „gov.rs“ домена.</p>
      <ul>
        <li>Уколико АМРЕС корисник испуњава услов за „ac.rs“ домен, а није регистрован за коришћење TCS услуге, административни контакт може упутити захтев за регистрацију преко портала <a href="http://registar.ac.rs/" target="_blank" rel="noreferrer">Регистар</a>.</li>
        <li>Уколико АМРЕС корисник испуњава услов за „edu.rs“ и „gov.rs“ домене, а није регистрован за коришћење TCS услуге, административни контакт може упутити захтев и доставити доказ о регистрацији званичног домена институције унутар тих домена на адресу <a href="mailto:tcs@amres.ac.rs">tcs@amres.ac.rs</a>.</li>
      </ul>
      <p>Приликом регистрације, неопходно је приложити попуњену, потписану и оверену <a href="/dokumenti/institucije/digitalni-sertifikati/Saglasnost_TCS.doc">Сагласност за коришћење услуге издавања TCS сертификата</a>. Сагласност се састоји од две изјаве, једне на српском и друге на енглеском језику, у којима АМРЕС корисник потврђује да је упознат са условима и правима коришћења TCS услуге.</p>

      <p>АМРЕС корисници који су у тренутку преласка на нови HARICA портал били регистровани за TCS услугу не морају да пролазе претходно описану процедуру.</p>

      <p>Како би се реализовала пријава на нови HARICA портал, сви АМРЕС корисници регистровани за коришћење TCS услуге (у наставку: корисници TCS услуге) треба да делегирају минимално два администратора АМРЕС корисника која ће бити задужена за TCS услугу (у наставку: TCS администратори). TCS администратори морају да имају:</p>
      <ul>
        <li>налоге за АМРЕС администраторе у АМРЕС Админ бази података коју хостује АМРЕС, или</li>
        <li>налоге за запослене у оквиру Даваоца идентитета институције, који је регистрован у иАМРЕС Федерацији Идентитета и придружен <em>eduGAIN</em> интерфедерацији,</li>
        <li>вредност атрибута <em>eduPersonEntitlement</em> дефинисану у бази као <em>urn:mace:amres.ac.rs:amres:entitlement:tcs:admin</em>.</li>
      </ul>
      <p>Све организације на порталу креира и валидира АМРЕС. Све домене на порталу додаје (осим примарног који је већ додат) TCS администратор, који такође валидира све домене.</p>

      <p><strong>Важна напомена:</strong></p>
      <ul>
        <li>Домен имејл адресе TCS администратора мора да се поклапа са званичним доменом институције који је регистрован у оквиру организације на порталу, пошто се на основу тог домена налог TCS администратора аутоматски повезује са организацијом.</li>
        <li>Уколико је у неком тренутку потребно TCS администратору који је већ креиран на порталу променити привилегије или статус, потребно је послати захтев на адресу <a href="mailto:tcs@amres.ac.rs">tcs@amres.ac.rs</a>.</li>
      </ul>

      <p>Уколико АМРЕС корисници желе да се региструју и пријаве за коришћење TCS услуге, препоручује се да испрате <a href="/dokumenti/institucije/digitalni-sertifikati/tcs2025/Uputstvo_za_registraciju_za_TCS_uslugu.pdf">Упутство за регистрацију АМРЕС корисника за коришћење TCS услуге и пријаву организације за HARICA портал</a>.</p>

      <p>Процедура пријаве корисника TCS услуге и приступа порталу састоји се од следећих корака:</p>
      <ol>
        <li>TCS администратор обавештава АМРЕС да жели да користи TCS услугу и доставља имејл који ће се користити за обавештења са портала, слањем захтева на <a href="mailto:tcs@amres.ac.rs">tcs@amres.ac.rs</a>.</li>
        <li>TCS администратор креира налог у АМРЕС Админ бази података или у оквиру Даваоца идентитета своје институције који је регистрован у иАМРЕС Федерацији Идентитета и придружен <em>eduGAIN</em> интерфедерацији.</li>
        <li>TCS администратор се аутентификује и креира налог на HARICA порталу.</li>
        <li>TCS администратор мора да омогући 2FA за свој налог.</li>
        <li>АМРЕС додаје организацију и поставља имејл за обавештења. TCS администратор обавештава АМРЕС о креираном налогу, а АМРЕС подешава администраторске привилегије за налог TCS администратора.</li>
        <li>TCS администратор мора да прође кроз процедуру додавања и валидације домена.</li>
        <li>TCS администратор може да захтева сертификате тек након што су организација и домен валидирани.</li>
      </ol>

      <p>На посебној веб-страници може се пронаћи више информација о <AppLink href={{ to: "/institucije/digitalni-sertifikati/centralni-portal-tcs" }} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">организацији HARICA портала</AppLink>.</p>

      <h3>Валидација организације</h3>
      <p>Валидација организације представља процес у коме HARICA проверава тачност података о одређеној организацији који су наведени на порталу.</p>
      <p>У оквиру TCS услуге за издавање дигиталних серверских и клијентских сертификата, корисници могу прибавити сертификате следећег нивоа заштите:</p>
      <ul><li><strong>Organization Validation (OV)</strong> – регуларна валидација организације.</li></ul>
      <p><strong>Сертификати типа OV</strong> су <em>SSL</em> сертификати у којима је уписана проверена општа информација о организацији која је власник сертификата.</p>
      <p>HARICA тим врши OV валидацију организације у складу са препорукама <a href="https://cabforum.org/" target="_blank" rel="noreferrer">CAB форума</a> и проверава податке организације у признатим базама података треће стране, које не поседује NREN (у овом случају АМРЕС), као ни сама институција која је корисник TCS услуге (АМРЕС корисник).</p>
      <p>За АМРЕС кориснике, АМРЕС врши OV валидацију организације провером и достављањем доказа из <a href="https://www.purs.gov.rs/pib.html" target="_blank" rel="noreferrer">ПИБ регистра</a>.</p>
      <p>OV валидација организације се обнавља на две године и тим процесом управља АМРЕС.</p>
    </div>
  );
}
