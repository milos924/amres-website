import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/institucije/digitalni-sertifikati/kako-pribaviti-sertifikat")({ component: Procedure });

function Procedure() {
  const { lang, t } = useLang();
  const en = lang === "en";
  return (
    <div className="prose-amres w-full" lang={en ? "en" : undefined}>
      <h2>{t("Процедура за прибављање сертификата")}</h2>
      <p>{t("Да би АМРЕС корисник могао да захтева дигитални сертификат неопходно је да претходно испуни следеће предуслове:")}</p>
      <ul>
        <li>{en ? "The AMRES user must have a registered domain under ac.rs, edu.rs or gov.rs." : "АМРЕС корисник мора имати регистрован домен у оквиру „ac.rs“, „edu.rs“ и „gov.rs“ домена;"}</li>
        <li>{t("АМРЕС корисник мора бити регистрован за коришћење TCS услуге и мора имати креирану организацију и налог на HARICA порталу,")}</li>
        <li>{en ? "AMRES must have completed the organisation validation procedure." : "АМРЕС је комплетирао процедуру валидације организације;"}</li>
        <li>{t("АМРЕС корисник је успешно креирао и комплетирао процедуру валидације домена.")}</li>
      </ul>
      <p>{t("Уколико су сви предуслови испуњени, администратори АМРЕС корисника могу преко HARICA портала захтевати неограничен број серверских и клијентских сертификата за потребе својих сервера и крајњих корисника. Коришћењем TCS услуге, АМРЕС корисници могу прибавити следеће типове сертификата:")}</p>
      <ul>
        <li>{en ? "Single-domain server certificate with organisation validation (OV SSL)." : "Серверски сертификат за једно доменско име са валидацијом организације (OV SSL);"}</li>
        <li>{en ? "Multi-domain server certificate with organisation validation (OV Multi-Domain)." : "Серверски сертификат за више доменских имена са валидацијом организације (OV Multi-Domain);"}</li>
        <li>{en ? "Wildcard server certificate for all subdomains of one domain with organisation validation (OV Wildcard)." : "Серверски сертификат за сва поддоменска имена једног домена са валидацијом организације (OV Wildcard);"}</li>
        <li>{en ? "Client email certificate for encryption and signing (S/MIME email only, IV+OV)." : "Клијентски имејл сертификат за енкрипцију и потписивање (S/MIME email only, IV+OV);"}</li>
        <li>{t("Грид сертификати.")}</li>
      </ul>
      {en ? <p>Administrators should follow the guidance in the <a href="/dokumenti/institucije/digitalni-sertifikati/tcs2025/Uputstvo_za_TCS_administratore.pdf">TCS Administrator Guide</a> when obtaining certificates.</p> : <p>Администраторима се препоручује да приликом прибављања сертификата испрате смернице дате у <a href="/dokumenti/institucije/digitalni-sertifikati/tcs2025/Uputstvo_za_TCS_administratore.pdf">Упутству за TCS администраторе</a>.</p>}
      {en ? <p><strong>Note:</strong> Leave the <em>stateOrProvinceName</em> option blank when generating a certificate request.</p> : <p><strong>Напомена:</strong> Приликом генерисања захтева за сертификат, опцију <em>stateOrProvinceName</em> потребно је оставити празном.</p>}
    </div>
  );
}
