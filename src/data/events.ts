export type EventType = "Тренинг" | "Радионица" | "Семинар" | "Састанак";
export type EventContentBlock = { paragraph: string } | { list: string[] };

export type AmresEvent = {
  slug: string;
  title: string;
  start: string;
  end?: string;
  dateLabel: string;
  time: string;
  location: string;
  type: EventType;
  description: string;
  details?: string[];
  contentBlocks?: EventContentBlock[];
  resourceLinks?: { label: string; href: string }[];
  registrationUrl?: string;
  agenda?: { time: string; title: string; section?: boolean }[];
  mapEmbedUrl?: string;
  externalUrl?: string;
};

export const events: AmresEvent[] = [
  {
    slug: "iamres-trening2",
    title: "иАМРЕС тренинг",
    start: "2025-12-22",
    end: "2025-12-23",
    dateLabel: "22. / 23. децембар 2025.",
    time: "10:00 - 17:00",
    location: "Академска мрежа Републике Србије - АМРЕС, Булевар краља Александра 90, мезанин",
    type: "Тренинг",
    description: "Теоријски и практични тренинг за администраторе АМРЕС корисника о увођењу иАМРЕС услуге.",
    details: [
      "Федерација Идентитета значајно поједностављује интер-институционално коришћење веб-сервиса. У оквиру Федерације Идентитета, корисник поседује један дигитални идентитет (скуп корисничког имена, лозинке и других података о њему) који му обезбеђује матична институција у којој ради или студира. Коришћењем тог дигиталног идентитета, корисник може приступити сервисима који се нуде кроз Федерацију Идентитета. Институције које својим корисницима обезбеђују дигитални идентитет називају се Даваоци идентитета, а институције које нуде ресурсе су Даваоци сервиса и заједно чина иАМРЕС Федерацију Идентитета.",
      "Путем иАМРЕС услуге крајњим корисницима доступан је широк спектар сервиса који могу бити од користи професорима, истраживачима и студентима. Преглед доступних сервиса налази се на страници [**листа корисника и сервиса**](/institucije/iamres-federacija-identiteta/lista-korisnika-i-servisa). Препоручујемо институцијама које су АМРЕС корисници да се прикључе иАМРЕС Федерацији Идентитета.",
      "АМРЕС корисник који жели да користи иАМРЕС услугу може реализивати свој аутентификациони сервер Даваоца идентитета. АМРЕС је израдио упутства за имплементацију Даваоца Идентитета и базе дигиталних идентитета крајњих корисника [https://docs.amres.ac.rs/uputstva/shibboleth/shibboleth/](https://docs.amres.ac.rs/uputstva/shibboleth/shibboleth/) и [https://docs.amres.ac.rs/uputstva/ldap/LDAP_debian_ubuntu/](https://docs.amres.ac.rs/uputstva/ldap/LDAP_debian_ubuntu/).",
      "Овај тренинг има за циљ повећање броја институција повезаних на иАМРЕС услугу. Тренинг је намењен администраторима АМРЕС корисника и састоји се од теоретског и практичног дела. За практични део тренинга потребно је да понесете ваш рачунар. Учесници ће добити сав неопходан материјал који ће им олакшати вежбу. За сва додатна питања можете нам се обратити на [helpdesk@amres.ac.rs](mailto:helpdesk@amres.ac.rs).",
    ],
    agenda: [
      { time: "10:00 - 11:00", title: "Увод" },
      { time: "11:00 - 11:30", title: "Пауза" },
      { time: "11:30 - 13:30", title: "Имплементација openLDAP базе дигиталних идентитета крајњих корисника" },
      { time: "13:30 - 15:00", title: "Пауза" },
      { time: "15:00 - 17:00", title: "Имплементација Shibboleth алата за SAML аутентификацију" },
    ],
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2830.797861605813!2d20.475291!3d44.805308!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a7aa1dc226525%3A0x2bc50dfe1b162760!2sAkademska%20mre%C5%BEa%20Republike%20Srbije%20AMRES!5e0!3m2!1ssr!2sus!4v1728484627212!5m2!1ssr!2sus",
  },
  {
    slug: "iamres-trening-2024",
    title: "иАМРЕС тренинг",
    start: "2024-12-26",
    dateLabel: "26. децембар 2024.",
    time: "10:00 - 17:00",
    location: "Академска мрежа Републике Србије - АМРЕС, Булевар краља Александра 90, мезанин",
    type: "Тренинг",
    description: "Теоријски и практични тренинг за администраторе АМРЕС корисника о дигиталним идентитетима и иАМРЕС федерацији.",
    details: [
      "Федерација Идентитета значајно поједностављује интер-институционално коришћење веб-сервиса. У оквиру Федерације Идентитета, корисник поседује један дигитални идентитет (скуп корисничког имена, лозинке и других података о њему) који му обезбеђује матична институција у којој ради или студира. Коришћењем тог дигиталног идентитета, корисник може приступити сервисима који се нуде кроз Федерацију Идентитета. Институције које својим корисницима обезбеђују дигитални идентитет називају се Даваоци идентитета, а институције које нуде ресурсе су Даваоци сервиса и заједно чина иАМРЕС Федерацију Идентитета.",
      "Путем иАМРЕС услуге крајњим корисницима доступан је широк спектар сервиса који могу бити од користи професорима, истраживачима и студентима. Преглед доступних сервиса налази се на страници [**листа корисника и сервиса**](/institucije/iamres-federacija-identiteta/lista-korisnika-i-servisa). Препоручујемо институцијама које су АМРЕС корисници да се прикључе иАМРЕС Федерацији Идентитета.",
      "АМРЕС корисник који жели да користи иАМРЕС услугу може реализивати свој аутентификациони сервер Даваоца идентитета. АМРЕС је израдио упутства за имплементацију Даваоца Идентитета и базе дигиталних идентитета крајњих корисника [https://docs.amres.ac.rs/uputstva/shibboleth/shibboleth/](https://docs.amres.ac.rs/uputstva/shibboleth/shibboleth/) и [https://docs.amres.ac.rs/uputstva/ldap/LDAP_debian_ubuntu/](https://docs.amres.ac.rs/uputstva/ldap/LDAP_debian_ubuntu/).",
      "Овај тренинг ће бити организован у четвртак 26. децембра и за циљ има повећање броја институција повезаних на иАМРЕС услугу. Тренинг је намењен администраторима АМРЕС корисника и састоји се од теоретског и практичног дела. За практични део тренинга потребно је да понесете ваш рачунар. Учесници ће добити сав неопходан материјал који ће им олакшати вежбу. За сва додатна питања можете нам се обратити на [helpdesk@amres.ac.rs](mailto:helpdesk@amres.ac.rs).",
    ],
    agenda: [
      { time: "10:00 - 11:00", title: "Увод" },
      { time: "11:00 - 11:30", title: "Пауза" },
      { time: "11:30 - 13:30", title: "Имплементација openLDAP базе дигиталних идентитета крајњих корисника" },
      { time: "13:30 - 15:00", title: "Пауза" },
      { time: "15:00 - 17:00", title: "Имплементација Shibboleth алата за SAML аутентификацију" },
    ],
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2830.797861605813!2d20.475291!3d44.805308!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a7aa1dc226525%3A0x2bc50dfe1b162760!2sAkademska%20mre%C5%BEa%20Republike%20Srbije%20AMRES!5e0!3m2!1ssr!2sus!4v1728484627212!5m2!1ssr!2sus",
  },
  {
    slug: "eduroam-trening-2016",
    title: "eduroam тренинг",
    start: "2016-04-28",
    dateLabel: "28. април 2016.",
    time: "09:00 - 17:00",
    location: "Рачунски центар Електротехничког факултета у Београду\nБулевар краља Александра 73а\nПавиљон Рашовић, I спрат, лабораторија 26",
    type: "Тренинг",
    description: "Теоријски и практични тренинг за администраторе о eduroam и иАМРЕС услугама и имплементацији ААИ инфраструктуре.",
    contentBlocks: [
      { paragraph: "Сви данас доступни напредни ИТ сервиси захтевају инфраструктуру за аутентификацију и ауторизацију (ААИ). ААИ концепт се заснива на модуларности - омогућава повезивање нових сервиса у већ постојећи систем. Циљ овог тренинга је да учеснике упозна са *eduroam* и иАМРЕС услугама, као и са једноставним начином инсталације и конфигурације свих елемената (базе са корисничким налозима и RADIUS сервера) неопходних за креирање скалабилне ААИ инфраструктуре. Тренинг обухвата следеће теме:" },
      { list: [
        "упознавање са eduroam и иАМРЕС услугама,",
        "инсталација и конфигурација OpenLDAP софтвера за креирање система за менаџмент идентитета,",
        "инсталација и конфигурација FreeRADIUS софтвера за имплементацију RADIUS сервера и употребу у оквиру *eduroam* услуге.",
      ] },
      { paragraph: "Овај тренинг ће бити организован у четвртак 28. априла, као наставак иницијативе АМРЕС-а која за циљ има повећање броја институција повезаних на *eduroam* услугу, а реализован је у сарадњи са *Campus Best Practice* таском у оквиру GEANT4-1 пројекта. Тренинг је намењен администраторима АМРЕС корисника и састоји се од теоретског и практичног дела. За практични део тренинга потребно је да понесете ваш рачунар. Како бисте у потпуности могли да учествујете у тренингу потребно је да имате инсталиране: VirtualBox и putty. Учесници ће добити сав неопходан материјал који ће им олакшати вежбу." },
      { paragraph: "Као резултат тренинга очекује се бољи ниво разумевања ААИ концепта кроз примену у *eduroam* услузи. Тренинг је осмишљен за администраторе који раде или ће радити на имплементацији RADIUS сервера, као и за оне који желе да стекну или учврсте своје знање. Број места је ограничен на 25, па је потребно благовремено обезбедити учешће. Регистрација ће бити отворена до уторка, 26. априла. За сва додатна питања можете нам се обратити на [helpdesk@amres.ac.rs](mailto:helpdesk@amres.ac.rs)." },
    ],
    registrationUrl: "https://www.amres.ac.rs/dogadjaji/eduroam-trening-registracija",
    agenda: [
      { time: "09:00 - 11:00", title: "Увод, [Упутство за FreeRADIUS и LDAP конфигурацију](/dokumenti/dogadjaji/eduroam_trening/Uputstvo_za_FreeRADIUS_i_LDAP_konfiguraciju.pdf), [Cookbook](/dokumenti/dogadjaji/eduroam_trening/RADIUS_i_LDAP_konfiguracija.pdf)" },
      { time: "11:00 - 11:30", title: "Пауза" },
      { time: "11:30 - 13:30", title: "Први део тренинга" },
      { time: "13:30 - 15:00", title: "Пауза" },
      { time: "15:00 - 17:00", title: "Други део тренинга" },
    ],
    mapEmbedUrl: "https://www.google.com/maps/d/embed?mid=zCxnrQ8pQ6Fs.k8kicl9zWHFI",
  },
  {
    slug: "aai-radionica-2015",
    title: "Радионица „ААИ системи и њихова примена у оквиру eduroam и иАМРЕС услуга“",
    start: "2015-12-10",
    end: "2015-12-24",
    dateLabel: "10. и 24. децембар 2015.",
    time: "09:00–12:00 (два термина)",
    location: "Централна зграда Универзитета у Новом Саду, мултимедијална сала И-16",
    type: "Радионица",
    description: "Теоријска и практична радионица о управљању дигиталним идентитетима и постављању инфраструктуре за eduroam и иАМРЕС.",
    details: [
      "Радионицу су организовали Универзитет у Новом Саду и АМРЕС за администраторе АМРЕС корисника. Циљ је био да учеснике упозна са eduroam и иАМРЕС сервисима и инсталацијом и конфигурацијом базе корисничких налога и RADIUS сервера.",
      "Теме су обухватиле основе менаџмента идентитета, LDAP директоријум и OpenLDAP, као и RADIUS протокол и FreeRADIUS за eduroam и иАМРЕС услуге.",
    ],
    contentBlocks: [
      { paragraph: "Сви данас доступни напредни ИТ сервиси захтевају инфраструктуру за аутентификацију и ауторизацију (ААИ). ААИ парадигма подразумева да се једном направљена инфраструктура користи модуларно, омогућавајући повезивање нових сервиса у већ постојећи систем." },
      { paragraph: "Циљ радионице је био да полазнике упозна са eduroam и иАМРЕС сервисима, као и са једноставним начином инсталације и конфигурације свих елемената неопходних за креирање скалабилне и модуларне ААИ инфраструктуре." },
      { list: ["Упознавање са eduroam и иАМРЕС услугама", "Инсталација и конфигурација OpenLDAP софтвера за креирање система за менаџмент идентитета", "Инсталација и конфигурација FreeRADIUS софтвера за имплементацију RADIUS сервера и употребу у eduroam и иАМРЕС услугама"] },
      { paragraph: "Радионица је организована у два термина, 10. и 24. децембра 2015. године, као резултат сарадње Универзитета у Новом Саду и АМРЕС-а. Тренинг је био намењен администраторима АМРЕС корисника и састојао се од теоретског и практичног дела. Број места био је ограничен на 25 за сваку радионицу." },
      { paragraph: "Регистровани учесници: [списак за радионицу 10. децембра](https://www.amres.ac.rs/radionica-aai-sistemi-primena-eduroam-iamres-lista-10-12-2015) и [списак за радионицу 24. децембра](https://www.amres.ac.rs/radionica-aai-sistemi-primena-eduroam-iamres-lista-24-12-2015). За додатна питања: [armuns@uns.ac.rs](mailto:armuns@uns.ac.rs) или [helpdesk@amres.ac.rs](mailto:helpdesk@amres.ac.rs)." },
      { paragraph: "Пријава за термин 10. децембра: [регистрација](https://www.amres.ac.rs/radionica-aai-sistemi-primena-eduroam-iamres-registracija-10-12-2015). За термин 24. децембра: [регистрација](https://www.amres.ac.rs/radionica-aai-sistemi-primena-eduroam-iamres-registracija-24-12-2015)." },
    ],
    agenda: [
      { time: "", title: "Основе менаџмента идентитета", section: true },
      { time: "09:00 - 09:30", title: "[Шта је дигитални идентитет?](https://www.amres.ac.rs/dokumenti/dogadjaji/radionica_aai_sistemi_primena_eduroam_iamres/uvod_digitalni_identiteti.pdf)" },
      { time: "", title: "Увод у eduroam" },
      { time: "", title: "Увод у иАМРЕС федерацију" },
      { time: "", title: "Захтеви и препоруке за имплементацију система за менаџмент идентитета" },
      { time: "", title: "LDAP директоријум", section: true },
      { time: "09:30 - 10:45", title: "[LDAP софтвер и организација података](https://www.amres.ac.rs/dokumenti/dogadjaji/radionica_aai_sistemi_primena_eduroam_iamres/LDAP.pdf)" },
      { time: "", title: "Употреба LDAP шема и класа: inetOrgPerson, eduPerson и eduOrg класе; rsEdu шема, rsEduOrganization и rsEduPerson класе" },
      { time: "", title: "Инсталација и подешавање OpenLDAP-а" },
      { time: "", title: "RADIUS протокол", section: true },
      { time: "10:45 - 12:00", title: "[Основни појмови RADIUS протокола](https://www.amres.ac.rs/dokumenti/dogadjaji/radionica_aai_sistemi_primena_eduroam_iamres/RADIUS.pdf)" },
      { time: "", title: "FreeRADIUS" },
      { time: "", title: "Инсталација FreeRADIUS-а" },
      { time: "", title: "Подешавање FreeRADIUS-а за потребе eduroam и иАМРЕС услуга" },
    ],
    mapEmbedUrl: "https://mapsengine.google.com/map/embed?mid=zCxnrQ8pQ6Fs.kqXIFix997m0",
  },
  {
    slug: "amres-sastanak-administratori-2013",
    title: "АМРЕС састанак за администраторе",
    start: "2013-12-12",
    dateLabel: "12. децембар 2013.",
    time: "10:00–16:00",
    location: "Свечана сала Грађевинског факултета Универзитета у Београду, Булевар краља Александра 73, I спрат",
    type: "Састанак",
    description: "Скуп намењен администраторима АМРЕС корисника са презентацијама о новинама у инфраструктури, безбедности и корисничким сервисима.",
    details: [
      "На састанку су представљени статус и изазови АМРЕС мреже, иАМРЕС, eduroam и CAT алат, FileSender, видео-конференције и MCU услуга, TCS сертификати, VPN и веб-филтрирање.",
      "Програм је обухватио презентације и отворену дискусију за администраторе АМРЕС корисника.",
    ],
  },
  {
    slug: "seminar-sigurnosti-2015",
    title: "Семинар сигурности на Радионици „Сигурност мреже и мрежних сервиса, Београд 2015.“",
    start: "2015-03-20",
    dateLabel: "20. март 2015.",
    time: "Није наведено",
    location: "Хотел Holiday Inn, Београд",
    type: "Семинар",
    description: "Семинар у оквиру Радионице „Сигурност мреже и мрежних сервиса, Београд 2015.“",
    externalUrl: "http://cbp.rcub.bg.ac.rs/?page_id=606",
  },
  {
    slug: "trening-sigurnosti-2015",
    title: "Тренинг сигурности на Радионици „Сигурност мреже и мрежних сервиса, Београд 2015.“",
    start: "2015-03-18",
    end: "2015-03-19",
    dateLabel: "18–19. март 2015.",
    time: "Није наведено",
    location: "Хотел Holiday Inn, Београд",
    type: "Тренинг",
    description: "Тренинг у оквиру Радионице „Сигурност мреже и мрежних сервиса, Београд 2015.“",
    externalUrl: "http://cbp.rcub.bg.ac.rs/?page_id=606",
  },
  {
    slug: "linux-sigurnost-2013",
    title: "Састанак „Сигурност Linux оперативних система“",
    start: "2013-11-14",
    dateLabel: "14. новембар 2013.",
    time: "Није наведено",
    location: "Рачунски центар Универзитета у Београду",
    type: "Састанак",
    description: "Састанак посвећен безбедности Linux оперативних система.",
    externalUrl: "http://cbp.rcub.bg.ac.rs/?page_id=147",
  },
  {
    slug: "cbp-iskustva-zabljak-2013",
    title: "Радионица „CBP искуства“",
    start: "2013-02-27",
    dateLabel: "27. фебруар 2013.",
    time: "Није наведено",
    location: "Жабљак, Црна Гора",
    type: "Радионица",
    description: "Радионица о искуствима из Campus Best Practice активности.",
    externalUrl: "http://cbp.rcub.bg.ac.rs/?page_id=149",
  },
  {
    slug: "cbp-iskustva-banjaluka-2012",
    title: "Радионица „CBP искуства“",
    start: "2012-11-01",
    dateLabel: "1. новембар 2012.",
    time: "Није наведено",
    location: "Бањалука, Босна и Херцеговина",
    type: "Радионица",
    description: "Радионица о искуствима из Campus Best Practice активности.",
    externalUrl: "http://cbp.rcub.bg.ac.rs/?page_id=149",
  },
  {
    slug: "sigurnost-2011",
    title: "Радионица „Сигурност 2011“",
    start: "2011-02-22",
    dateLabel: "22. фебруар 2011.",
    time: "Није наведено",
    location: "Рачунски центар Електротехничког факултета",
    type: "Радионица",
    description: "Радионица посвећена безбедности рачунарских система и мрежа.",
    externalUrl: "http://cbp.rcub.bg.ac.rs/?page_id=149",
  },
  {
    slug: "amres-wireless-trening-2011",
    title: "АМРЕС Wireless тренинг",
    start: "2011-09-12",
    dateLabel: "12. септембар 2011.",
    time: "Није наведено",
    location: "Електротехнички факултет Универзитета у Београду",
    type: "Тренинг",
    description: "Тренинг посвећен бежичној мрежи и АМРЕС Wireless услугама.",
    externalUrl: "http://cbp.rcub.bg.ac.rs/?page_id=149",
  },
  {
    slug: "amres-network-monitoring-2009",
    title: "Радионица „AMRES Network Monitoring Systems“",
    start: "2009-10-20",
    end: "2009-10-21",
    dateLabel: "20–21. октобар 2009.",
    time: "Није наведено",
    location: "Електротехнички факултет Универзитета у Београду",
    type: "Радионица",
    description: "Радионица о системима за надгледање АМРЕС мреже.",
    externalUrl: "http://cbp.rcub.bg.ac.rs/?page_id=149",
  },
];

export function isUpcoming(e: AmresEvent, todayIso: string) {
  return (e.end ?? e.start) >= todayIso;
}

export function getEvent(slug: string) {
  return events.find((event) => event.slug === slug);
}

/** Builds an iCalendar file so visitors can add an event to their calendar. */
export function buildIcs(e: AmresEvent) {
  const d = (iso: string) => iso.replace(/-/g, "");
  const endExclusive = (() => {
    const dt = new Date(`${e.end ?? e.start}T00:00:00Z`);
    dt.setUTCDate(dt.getUTCDate() + 1);
    return dt.toISOString().slice(0, 10);
  })();
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AMRES//Dogadjaji//SR",
    "BEGIN:VEVENT",
    `UID:${e.slug}@amres.ac.rs`,
    `DTSTART;VALUE=DATE:${d(e.start)}`,
    `DTEND;VALUE=DATE:${d(endExclusive)}`,
    `SUMMARY:${e.title}`,
    `LOCATION:${e.location}`,
    `DESCRIPTION:${e.description} (${e.time})`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
