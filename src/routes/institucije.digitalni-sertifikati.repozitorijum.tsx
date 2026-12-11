import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/institucije/digitalni-sertifikati/repozitorijum")({ component: Repository });

const documentLinks = {
  consent: "/dokumenti/institucije/digitalni-sertifikati/Saglasnost_TCS.doc",
  policy: "/dokumenti/institucije/digitalni-sertifikati/tcs2020/TCS_Pravilnik.pdf",
  registration: "/dokumenti/institucije/digitalni-sertifikati/tcs2025/Uputstvo_za_registraciju_za_TCS_uslugu.pdf",
  admins: "/dokumenti/institucije/digitalni-sertifikati/tcs2025/Uputstvo_za_TCS_administratore.pdf",
  singleDomainConfig: "/dokumenti/institucije/digitalni-sertifikati/SCSreq.cnf",
  multiDomainConfig: "/dokumenti/institucije/digitalni-sertifikati/MultiSCSreq.cnf",
  oldRsaRoot: "/dokumenti/institucije/digitalni-sertifikati/tcs2025/Harica-root_CA-2015-2040.pem",
} as const;

function Repository() {
  const { lang } = useLang();
  if (lang === "en") return <div className="prose-amres w-full max-w-none" lang="en">
    <h2>Repository</h2><p>This page contains the documents, guides and files used to register for TCS and obtain TCS certificates.</p>
    <h3>Consent to use the TCS service</h3><ul><li><a href={documentLinks.consent}>Consent to use the TCS certificate issuance service</a></li></ul>
    <h3>TCS user rights and responsibilities</h3><ul><li><a href={documentLinks.policy}>TCS certificate service rules</a></li></ul>
    <h3>Registering an AMRES user organisation in the SCM portal</h3><ul><li><a href={documentLinks.registration}>Guide to registering an AMRES user for TCS</a></li></ul>
    <h3>Guides</h3><ul><li><a href={documentLinks.admins}>TCS Administrator Guide</a></li></ul>
    <h3>Configuration file templates</h3><ul><li><a href={documentLinks.singleDomainConfig}>Configuration file for single-domain and wildcard certificates</a></li><li><a href={documentLinks.multiDomainConfig}>Configuration file for multi-domain certificates</a></li></ul>
    <h3>TCS certification authority certificates</h3><h4>RSA chain</h4><p><strong>Option 1:</strong></p>
    <ul><li><strong>Intermediate certificate — GEANT OV TLS (RSA):</strong> <a href="https://repo.harica.gr/certs/HARICA-GEANT-TLS-R1.pem" target="_blank" rel="noreferrer">CN=GEANT TLS RSA 1, O=Hellenic Academic and Research Institutions CA, C=GR</a></li><li><strong>New self-signed root certificate:</strong> <a href="https://repo.harica.gr/certs/HARICA-TLS-Root-2021-RSA.pem" target="_blank" rel="noreferrer">CN=HARICA TLS RSA Root CA 2021, O=Hellenic Academic and Research Institutions CA, C=GR</a></li></ul>
    <p><strong>Option 2</strong> (include in applications requiring maximum compatibility, such as <strong>eduroam CAT</strong>):</p>
    <ul><li><strong>Intermediate certificate — GEANT OV TLS (RSA):</strong> <a href="https://repo.harica.gr/certs/HARICA-GEANT-TLS-R1.pem" target="_blank" rel="noreferrer">CN=GEANT TLS RSA 1, O=Hellenic Academic and Research Institutions CA, C=GR</a></li><li><strong>New root certificate cross-signed by the old root — Cross-signed Intermediate Root CA for GEANT OV TLS (RSA):</strong> <a href="https://repo.harica.gr/certs/HARICA-TLS-Root-2021-RSA-cross.pem" target="_blank" rel="noreferrer">CN=HARICA TLS RSA Root CA 2021, O=Hellenic Academic and Research Institutions CA, C=GR</a></li><li><strong>Old root certificate:</strong> <a href={documentLinks.oldRsaRoot}>HARICA TLS RSA Root CA 2015-2040</a></li></ul>
    <p><strong>Note for eduroam CAT:</strong> Windows can have a known issue when two trust paths are available. If certificates are already installed in the TrustStore, path selection may fail and a certificate may need to be removed manually; this is not recommended. Option 1 has proven reliable: use the new 2021 root certificate with the intermediate GEANT OV TLS (RSA) certificate in CAT. In the EAP RADIUS module, configure the GEANT OV TLS (RSA) intermediate followed by the new root from Option 2 to support devices that only have the 2015 root. If Option 1 does not work on Windows, use Option 2.</p>
    <h4>ECC chain</h4><ul><li><strong>Intermediate certificate — GEANT OV TLS (ECC):</strong> <a href="https://repo.harica.gr/certs/HARICA-GEANT-TLS-E1.pem" target="_blank" rel="noreferrer">CN=GEANT TLS ECC 1, O=Hellenic Academic and Research Institutions CA, C=GR</a></li><li><strong>New self-signed root certificate:</strong> <a href="https://repo.harica.gr/certs/HARICA-TLS-Root-2021-ECC.pem" target="_blank" rel="noreferrer">CN=HARICA TLS ECC Root CA 2021, O=Hellenic Academic and Research Institutions CA, C=GR</a></li><li><strong>New root certificate cross-signed by the old root — Cross-signed Intermediate Root CA for GEANT OV TLS (ECC):</strong> <a href="https://repo.harica.gr/certs/HARICA-TLS-Root-2021-ECC-cross.pem" target="_blank" rel="noreferrer">CN=HARICA TLS ECC Root CA 2021, O=Hellenic Academic and Research Institutions CA, C=GR</a> (for applications requiring maximum compatibility)</li><li><strong>Old root certificate:</strong> <a href="https://repo.harica.gr/certs/HaricaECCRootCA2015.pem" target="_blank" rel="noreferrer">HARICA TLS ECC Root CA 2015</a></li></ul>
    <h3>External documentation</h3><ul><li><a href="https://wiki.geant.org/download/attachments/929693773/TCS%20Server%20CAs%20CPS-2.1.pdf?api=v2" target="_blank" rel="noreferrer">TCS Certification Practice Statement — Server, eScience Server and Code Signing Certificates</a></li><li><a href="https://wiki.geant.org/download/attachments/929693773/TCS%20Personal%20CAs%20CPS-2.2.pdf?api=v2" target="_blank" rel="noreferrer">TCS Certification Practice Statement — Personal, eScience Personal and Document Signing Certificates</a></li><li><a href="https://wiki.geant.org/download/attachments/929693773/TCSG5-CPS-technical-addendum.pdf?api=v2" target="_blank" rel="noreferrer">TCSG5-CPS-technical-addendum</a></li></ul>
  </div>;
  return (
    <div className="prose-amres w-full max-w-none">
      <h2>Репозиторијум</h2>
      <p>Ова страница садржи сва неопходна документа, упутства и фајлове који се користе у процедурама регистрације и пријаве за коришћење TCS услуге, као и у процедурама за прибављање TCS сертификата.</p>

      <h3>Сагласност за коришћење TCS услуге</h3>
      <ul><li><a href={documentLinks.consent}>Сагласност за коришћење услуге издавања TCS сертификата</a></li></ul>

      <h3>Скуп права и обавеза корисника TCS услуге</h3>
      <ul><li><a href={documentLinks.policy}>Правилник коришћења услуге издавања TCS сертификата</a></li></ul>

      <h3>Пријава организације АМРЕС корисника за SCM портал</h3>
      <ul><li><a href={documentLinks.registration}>Упутство за регистрацију АМРЕС корисника за коришћење TCS услуге</a></li></ul>

      <h3>Упутства</h3>
      <ul><li><a href={documentLinks.admins}>Упутство за TCS администраторе</a></li></ul>

      <h3>Шаблонски конфигурациони фајлови</h3>
      <ul>
        <li><a href={documentLinks.singleDomainConfig}>Конфигурациони фајл за сертификате једним доменским именом (и wildcard сертификате)</a></li>
        <li><a href={documentLinks.multiDomainConfig}>Конфигурациони фајл за сертификате са више доменских имена</a></li>
      </ul>

      <h3>Сертификати сертификационог тела у TCS сервису</h3>
      <h4>RSA ланац</h4>
      <p><strong>Опција 1:</strong></p>
      <ul>
        <li><strong>Прелазни сертификат – GEANT OV TLS (RSA):</strong> <a href="https://repo.harica.gr/certs/HARICA-GEANT-TLS-R1.pem" target="_blank" rel="noreferrer">CN=GEANT TLS RSA 1, O=Hellenic Academic and Research Institutions CA, C=GR</a></li>
        <li><strong>Нови корени сертификат, самопотписани:</strong> <a href="https://repo.harica.gr/certs/HARICA-TLS-Root-2021-RSA.pem" target="_blank" rel="noreferrer">CN=HARICA TLS RSA Root CA 2021, O=Hellenic Academic and Research Institutions CA, C=GR</a></li>
      </ul>
      <p><strong>Опција 2</strong> (укључити у апликације где се захтева максимална компатибилност, попут <strong>eduroam CAT</strong>):</p>
      <ul>
        <li><strong>Прелазни сертификат – GEANT OV TLS (RSA):</strong> <a href="https://repo.harica.gr/certs/HARICA-GEANT-TLS-R1.pem" target="_blank" rel="noreferrer">CN=GEANT TLS RSA 1, O=Hellenic Academic and Research Institutions CA, C=GR</a></li>
        <li><strong>Нови корени сертификат, потписан старим кореним сертификатом – Cross-signed Intermediate Root CA for GEANT OV TLS (RSA):</strong> <a href="https://repo.harica.gr/certs/HARICA-TLS-Root-2021-RSA-cross.pem" target="_blank" rel="noreferrer">CN=HARICA TLS RSA Root CA 2021, O=Hellenic Academic and Research Institutions CA, C=GR</a></li>
        <li><strong>Стари корени сертификат:</strong> <a href={documentLinks.oldRsaRoot}>HARICA TLS RSA Root CA 2015-2040</a></li>
      </ul>
      <p><strong>Напомена за eduroam CAT:</strong> На Windows системима постоји <a href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/certificates-and-public-key-infrastructure-pki/secured-website-certificate-validation" target="_blank" rel="noreferrer">познати проблем</a> када постоје две путање за успостављање поверења. Ако су неки од сертификата већ инсталирани на TrustStore локацији, може доћи до проблема у одабиру путање и један од сертификата морао би ручно да се обрише, што није препоручљиво. Сценарио који се показао као функционалан је Опција 1, где се за проверу серверског сертификата користи нови корени сертификат из 2021. године, који се инсталира у оквиру CAT алата заједно са прелазним GEANT OV TLS (RSA) сертификатом. У оквиру EAP RADIUS модула поставља се прелазни сертификат GEANT OV TLS (RSA), праћен новим кореним сертификатом из Опције 2, како би се обезбедила компатибилност са уређајима који имају само стари корени сертификат из 2015. године. Уколико Опција 1 не ради на Windows уређајима, користи се Опција 2.</p>

      <h4>ECC ланац</h4>
      <ul>
        <li><strong>Прелазни сертификат – GEANT OV TLS (ECC):</strong> <a href="https://repo.harica.gr/certs/HARICA-GEANT-TLS-E1.pem" target="_blank" rel="noreferrer">CN=GEANT TLS ECC 1, O=Hellenic Academic and Research Institutions CA, C=GR</a></li>
        <li><strong>Нови корени сертификат, самопотписани:</strong> <a href="https://repo.harica.gr/certs/HARICA-TLS-Root-2021-ECC.pem" target="_blank" rel="noreferrer">CN=HARICA TLS ECC Root CA 2021, O=Hellenic Academic and Research Institutions CA, C=GR</a></li>
        <li><strong>Нови корени сертификат, потписан старим кореним сертификатом – Cross-signed Intermediate Root CA for GEANT OV TLS (ECC):</strong> <a href="https://repo.harica.gr/certs/HARICA-TLS-Root-2021-ECC-cross.pem" target="_blank" rel="noreferrer">CN=HARICA TLS ECC Root CA 2021, O=Hellenic Academic and Research Institutions CA, C=GR</a> (укључити у апликације где се захтева максимална компатибилност)</li>
        <li><strong>Стари корени сертификат:</strong> <a href="https://repo.harica.gr/certs/HaricaECCRootCA2015.pem" target="_blank" rel="noreferrer">HARICA TLS ECC Root CA 2015</a></li>
      </ul>

      <h3>Екстерна документација</h3>
      <ul>
        <li><a href="https://wiki.geant.org/download/attachments/929693773/TCS%20Server%20CAs%20CPS-2.1.pdf?api=v2" target="_blank" rel="noreferrer">TCS Certification Practice Statement - Server, eScience Server and Code Signing Certificates</a></li>
        <li><a href="https://wiki.geant.org/download/attachments/929693773/TCS%20Personal%20CAs%20CPS-2.2.pdf?api=v2" target="_blank" rel="noreferrer">TCS Certification Practice Statement - Personal, eScience Personal and Document Signing Certificates</a></li>
        <li><a href="https://wiki.geant.org/download/attachments/929693773/TCSG5-CPS-technical-addendum.pdf?api=v2" target="_blank" rel="noreferrer">TCSG5-CPS-technical-addendum</a></li>
      </ul>
    </div>
  );
}
