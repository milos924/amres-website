import type { Service } from "@/data/services";
import type { AmresEvent } from "@/data/events";
import type { NewsItem } from "@/data/news";

/** Local English copy keyed by its Serbian source text. Extend this file as page content is translated. */
export const englishCopy: Record<string, string> = {
  "Инфраструктура и приступ": "Infrastructure & access",
  "Сигурност": "Security",
  "Комуникациони сервиси": "Communication services",
  "Остале услуге": "Other services",
  "Права коришћења: ": "Eligibility: ",
  "Процедура и детаљи": "Process and details",
  "Све услуге": "All services",
  "Каталози": "Catalogues",
  "Услуге за институције": "Services for institutions",
  "Услуге за крајње кориснике": "Services for end users",
  "Институције": "Institutions",
  "Крајњи корисници": "End users",
  "Могућности": "Features",
  "Ко може да користи": "Who can use it",
  "Како активирати услугу": "How to activate the service",
  "Контактирајте нас": "Contact us",
  "Видео о eduGAIN": "Video about eduGAIN",
  "Услуга није пронађена | АМРЕС": "Service not found | AMRES",
  "Страница није пронађена | АМРЕС": "Page not found | AMRES",
  "Корисни ресурси": "Useful resources",
  "Сазнајте више": "Learn more",
  "Погледајте детаље": "View details",
  "Претрага сајта": "Search the site",
  "Претражите странице, услуге и вести…": "Search pages, services and news…",
  "Нема резултата.": "No results.",
  "Контакт": "Contact",
  "Догађаји": "Events",
  "Вести": "News",
  "Прикажи све": "View all",
  "Претходна": "Previous",
  "Следећа": "Next",
  "Пошаљите поруку": "Send a message",
  "Име": "First name",
  "Презиме": "Last name",
  "Институција": "Institution",
  "Порука": "Message",
  "Пошаљи поруку": "Send message",
  "Порука се отвара у вашем програму за е-пошту.": "The message opens in your email application.",
  "Политика приватности": "Privacy policy",
  "Услови коришћења": "Terms of use",
  "Мапа сајта": "Sitemap",
  "Сва права задржана.": "All rights reserved.",
  "Право коришћења: ": "Eligibility: ",
  "Прочитајте целу вест": "Read the full story",
  "Корак по корак": "Step by step",
  "Како до услуге": "How to access the service",
  "Опште информације": "General information",
  "Имејл": "Email",
  "Сви": "All",
  "Тренинг": "Training",
  "Радионица": "Workshop",
  "Семинар": "Seminar",
  "Састанак": "Meeting",
  "Предстојећи": "Upcoming",
  "Протекли": "Past",
  "Додај у календар": "Add to calendar",
  "Нема догађаја.": "No events.",
  "Агенда": "Agenda",
  "Место одржавања": "Venue",
  "Мапа локације:": "Location map:",
  "Инфраструктура": "Infrastructure",
  "Сервиси": "Services",
  "Међународна сарадња": "International cooperation",
  "Обавештења": "Announcements",
  "Повезане вести": "Related news",
  "Све": "All",
  "Актуелно": "Latest",
  "Вести и саопштења": "News and announcements",
  "Најновије информације, догађаји и обавештења.": "Latest information, events and announcements.",
  "Претрага вести": "Search news",
  "Претражите вести…": "Search news…",
  "Пронађено:": "Results:",
  "Нема вести за изабране критеријуме.": "No news match your search criteria.",
  "Пагинација": "Pagination",
};

export const englishServices: Record<string, Partial<Pick<Service, "title" | "short" | "description" | "content" | "features" | "eligibility" | "steps" | "callout" | "external">>> = {
  povezivanje: { title: "Connection to the AMRES infrastructure", short: "Connect an institution to the AMRES network and the internet." },
  "veb-proksi": { title: "Web proxy", short: "" },
  "veb-proksi-krajnji-korisnici": {
    title: "Web proxy",
    short: "Web proxy service for traffic proxying and protection of user devices.",
    content: [{ paragraphs: [
      "The web proxy service routes AMRES users' web traffic (HTTP/HTTPS) through AMRES web proxy devices. It improves the security of end-user devices and protects them from viruses and malicious content. Web traffic is also filtered to preserve the Academic Network's primary purpose: providing quality internet access for research and education in the Republic of Serbia.",
      "For more information about web content filtering, see [how AMRES proxy devices work](/institucije/veb-proksi/nacin-rada-amres-proksi-uredjaja). End users accessing the internet from the AMRES network must use the AMRES web proxy. Their HTTP/HTTPS traffic passes through proxy devices at the central AMRES network hub.",
      "To access the internet, end users must configure their browsers to use AMRES proxy devices. The technical contact is responsible for helping configure end-user computers. In coordination with the technical contact, users can follow the [browser proxy configuration guide](/dokumenti/krajnji-korisnici/veb-proksi/uputstvo_z%D0%B0_podesavanje_proksi_uredjaja_u_okviru_internet_pregledaca.pdf).",
    ]}],
  },
  "dns-hosting": { title: "DNS hosting", short: "Primary and secondary DNS hosting for institutional domains." },
  "registracija-domena": { title: "Domain registration", short: "Register domains under ac.rs and ак.срб." },
  eduroam: {
    title: "eduroam",
    short: "Secure Wi-Fi access at participating institutions in Serbia and around the world.",
    external: { label: "Visit the eduroam portal", href: "http://www.eduroam.amres.ac.rs/" },
  },
  vpn: { title: "VPN", short: "Securely access AMRES network resources over the internet." },
  "vpn-krajnji-korisnici": {
    title: "VPN service",
    short: "Secure access to AMRES resources and services from a remote location.",
    description: [
      "VPN (virtual private network) technology securely connects a user at a remote location to their institution's network over existing infrastructure such as the internet.",
    ],
    callout: "[NOTICE! The AMRES VPN server certificate has changed. Download the new ca.crt certificate and ta.key key.](/dokumenti/krajnji-korisnici/vpn/client_cert_key.zip)",
  },
  csirt: { title: "CSIRT", short: "Cybersecurity incident response and coordination for the AMRES community." },
  "digitalni-sertifikati": { title: "Digital certificates", short: "SSL/TLS certificates for eligible AMRES institutions." },
  "iamres-federacija": { title: "iAMRES Identity Federation", short: "Simplify secure access to services across institutions." },
  "iamres-mrps": {
    title: "Metadata Registration Practice Statement",
    short: "",
    description: [],
    content: [
      { paragraphs: ["Authors: A. Todosijević", "Publication date: 31.08.2022.", "Version: 2.0"] },
      {
        heading: "Definitions and Terminology",
        paragraphs: [
          'The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in RFC 2119 [RFC2119].',
          "The following terms are used in this document:",
        ],
        list: [
          "Identity Federation or iAMRES Identity Federation is the AMRES service by which identity federation is realized for AMRES needs, and within which Home organisations and Service Providers cooperate with the aim of authentication and exchange of appropriate data about end users in order to enable use of service.",
          "iAMRES Federation Operator is the organization that provides identity federation services as described by the Terms for provision of identity federation services. Federation operator for iAMRES Identity Federation is AMRES.",
          "Identity Federation User is AMRES user who has signed the agreement for Identity Federation User. Identity Federation User may be in capacity of Home organisation and/or Service Provider.",
          "Identity Federation Partner is a legal entity that does not have the status of AMRES user, and that has signed agreement for Identity Federation Partner. Identity Federation Partner may be exclusively in capacity of Service Provider.",
          "Terms for provision of identity federation services – A document describing the obligations, rights and expectations of the Federation members and the Identity Federation Operator, User and Partner.",
          "Registered Representative – Individuals authorized to act on behlaf of the Federation User or Partner.",
          "Entity – A discrete component that a Federation User or Partner wishes to register and describe in metadata. This is typically an Identity Provider or Service Provider.",
        ],
      },
      {
        heading: "Introduction and Applicability",
        paragraphs: [
          "This document describes the metadata registration practices of iAMRES Identity Federation.",
          "This document is effective immediately starting from the publication date.",
        ],
      },
      {
        heading: "Member Eligibility and Ownership",
        paragraphs: [
          "The procedure for becoming a member of the Identity Federation is described in the Terms for provision of identity federation services document.",
          "AMRES will register entities on behalf of Federation Partners and Users.",
          "AMRES may choose to register entities during (i.e., before the completion of) the formal joining process in good faith that the procedure will be finished within a reasonable time. This is to avoid having dependencies between technical and non-technical issues that delay the joining process unduly. After that the entity will either be formally registered or removed.",
          "AMRES may also choose to sponsor the registration of entities in the exceptional case where a service is considered to be of value to federation members but the party responsible for the entity is not currently willing or able to formally join the Federation at that time.",
          "To register a new entity, the Registered Representative needs to send request to AMRES via e-mail helpdesk@amres.ac.rs.",
          "Each entity's metadata is registered once with the iAMRES Identity Federation. Aggregated metadata of all registered entities is published by AMRES so that it can be consumed by all entities participating in iAMRES Identity Federation.",
          "The Entity eduGAIN publishing policy varies:",
        ],
        list: [
          "Identity Providers follow an opt-out policy, so they are published to eduGAIN, unless specified differently by the User they belong to.",
          "Service Providers follow an opt-in policy: they are published to eduGAIN only if the User or the Partner they belong to explicitly ask for the eduGAIN publishing.",
        ],
      },
      {
        paragraphs: [
          'iAMRES Identity Federation produces an "export metadata aggregate", published by AMRES, comprising the metadata of entities chosen to be exported to eduGAIN. The “export metadata aggregates” produced by the participating federations are all consumed by eduGAIN, which from them generates an "eduGAIN aggregate", that is made available for consumption by each participating federation.',
          'Entities from the ”eduGAIN aggregate” are checked for conformance to iAMRES Identity Federation standards and if satisfactory are re-published in the “iAMRES Identity Federation\'s aggregates” by AMRES, which are consumed by entities in iAMRES Identity Federation.',
        ],
      },
      {
        heading: "Metadata Format",
        paragraphs: [
          "Metadata for all entities registered by the Federation Operator shall make use of the metadata extension to indicate that the iAMRES Federation Operator is the registrar for the entity and to detail the version of the MRPS statement that applies to the entity. The following is a non-normative example:",
          '<mdrpi:RegistrationInfo registrationAuthority="https://federacija.iamres.ac.rs/" registrationInstant="2021-09-22T12:39:00Z"> <mdrpi:RegistrationPolicy xml:lang="en">https://www.amres.ac.rs/en/institutions/iamres-identity-federation/mrps </mdrpi:RegistrationPolicy> </mdrpi:RegistrationInfo>',
        ],
      },
      {
        heading: "Entity Eligibility and Validation",
        paragraphs: ["For each entity, AMRES is responsible for verifying that:"],
        list: [
          "All required information is present in the metadata;",
          "Metadata is correctly formatted;",
          "Identity federation User or Partner has the right to use particular domain names in relation to entityID attributes and <shibmd:Scope> elements;",
          "EntityID values are an absolute URI using http, https or urn schemes;",
          "Only necessary attributes are requested;",
          "Text content elements properly represents the organization or service(s) concerned;",
          "URLs specified in the metadata are valid;",
          "Protocol endpoints are properly protected with TLS/SSL certificates.",
        ],
      },
      {
        heading: "Entity Management",
        paragraphs: [
          "Once a Federation User or Partner has joined the iAMRES Identity Federation new entities may be added, modified or removed by the organisation with the approval of the Federation Operator.",
          "To change or remove an entity that has already been registered, the Registered Representative needs to send request to AMRES via e-mail helpdesk@amres.ac.rs.",
          "AMRES may amend or modify the Identity federation metadata at any time in order to, for example, but not limited to:",
        ],
        list: [
          "ensure the security and integrity of the metadata;",
          "comply with Interfederation agreements;",
          "improve interoperability, or",
          "generally add value to the metadata.",
        ],
      },
    ],
  },
  "video-konferencije": { title: "Video conferencing", short: "Professional video links between equipped rooms and institutions." },
  "veb-konferencije": {
    title: "Web conferencing",
    short: "Web meetings, lectures and webinars through the Zoom platform.",
    description: [
      "Holding meetings or lectures with participants in different locations is easy with the Web Conferencing service. Anyone with an internet-connected computer, tablet or smartphone can join a meeting or lecture with a single click on the relevant link.",
      "AMRES offers web conferencing to all its users except primary and secondary schools, for which the Ministry has provided suitable tools. The service is delivered through the Zoom platform.",
    ],
    content: [
      {
        heading: "Web conferencing features",
        paragraphs: ["The service offers a range of features that support the following activities:"],
        list: [
          "holding lectures, meetings and conferences with multiple participants,",
          "sharing a screen, presentation or application during a web conference,",
          "sharing documents, photographs and video,",
          "using an online whiteboard,",
          "recording meetings,",
          "chat,",
          "dividing participants into smaller groups and separate breakout rooms during a meeting,",
          "and more.",
        ],
      },
      {
        heading: "Booking a meeting or lecture room",
        paragraphs: ["To book a web conference room for up to 300 participants, send a request to [helpdesk@amres.ac.rs](mailto:helpdesk@amres.ac.rs) with the following information:"],
        list: [
          "Meeting date (state whether it is a one-time or recurring meeting),",
          "Meeting start time,",
          "Meeting duration,",
          "First and last name,",
          "Institution,",
          "Institutional email address,",
          "Position at the institution,",
          "Number of participants,",
          "Purpose and description of the meeting,",
          "Content of any poll you would like to present to participants.",
        ],
      },
      {
        paragraphs: [
          "Once the request is approved, the room access details (meeting ID, password, room URL, H.323 access details, etc.) and a Host Key will be sent to the email address in the request. The Host Key lets you claim the host role during the meeting. Please forward the access details and the [guide for participants](/dokumenti/krajnji-korisnici/veb-konferencije/Uputstvo_za_upotrebu_soba_za_veb-konferencije_u%C4%8Desnici.pdf) to the other participants.",
          "Detailed information about managing the room and running meetings is available in the [Guide to booking and using a web conference room](/dokumenti/krajnji-korisnici/veb-konferencije/Uputstvo_za_rezervaciju_i_upotrebu_soba_za_veb-konferencije.pdf).",
        ],
      },
      {
        heading: "Booking a webinar room",
        paragraphs: ["To book a webinar room for up to 1,000 attendees, including up to 300 active participants, send a request to [helpdesk@amres.ac.rs](mailto:helpdesk@amres.ac.rs) with the following information:"],
        list: [
          "First and last name,",
          "Institution name,",
          "Institutional email address,",
          "Position at the institution,",
          "Webinar description,",
          "Webinar date, time and duration,",
          "Expected number of attendees,",
          "Names and email addresses of collaborators who will actively take part in running the webinar (up to 300),",
          "Start time for the practice session before the webinar (preferably a few minutes before it begins),",
          "Name or names to receive the co-host role. This privilege is assigned during the practice session. State the names you will use in the webinar; you can also provide them during the practice session, which AMRES will attend.",
          "If you would like us to prepare a poll for the webinar, send the questions and answer options.",
        ],
      },
      {
        paragraphs: [
          "Once the request is approved, the webinar will be scheduled. You and your collaborators will initially receive panelist (active participant) roles and join the practice session at the scheduled time before the webinar. During that session, we will promote the people you identified to co-hosts.",
          "You and your collaborators will receive individual email links to join the webinar. You will also receive access details to forward to passive attendees.",
          "Detailed information about managing and joining a webinar is available in the [Guide to booking and using a webinar room](/dokumenti/krajnji-korisnici/veb-konferencije/Uputstvo_za_rezervaciju_i_upotrebu_soba_za_vebinar_v2.pdf).",
        ],
      },
      {
        heading: "Booking web conferencing licences",
        paragraphs: ["AMRES allocates web conferencing licences based on demand. Some licences may become available, so to reserve one, send a request to [helpdesk@amres.ac.rs](mailto:helpdesk@amres.ac.rs) with the following information:"],
        list: [
          "First and last name,",
          "Institution,",
          "Institutional email address,",
          "Position at the institution,",
          "Purpose and planned use of the licence.",
        ],
      },
      {
        paragraphs: [
          "Your request will be reviewed. If a licence becomes available and your request is approved, an activation email will be sent to the address provided.",
          "Detailed information about using the licence is available in the [Guide to using licences for the AMRES web conferencing service](/dokumenti/krajnji-korisnici/veb-konferencije/Uputstvo_za_upotrebu_licenci_za_AMRES_uslugu_veb-konferencija_v2.pdf).",
          "NOTE: A licence can host up to two meetings at the same time, with a combined maximum of 300 participants. More information is available in the [Guide to using licences for the AMRES web conferencing service](/dokumenti/krajnji-korisnici/veb-konferencije/Uputstvo_za_upotrebu_licenci_za_AMRES_uslugu_veb-konferencija_v2.pdf).",
        ],
      },
    ],
  },
  filesender: {
    title: "Large file transfer (FileSender)",
    short: "Exchange large files for research, multimedia and other cases where email is unsuitable.",
    description: [
      "FileSender is an AMRES service for exchanging large files. It is intended primarily for research data, multimedia content and other files that cannot conveniently be sent using ordinary tools such as email.",
      "FileSender is not intended for reliable archiving or permanent file availability. Files are stored temporarily and deleted after the period specified in the technical details, whether or not they have been downloaded.",
    ],
    content: [
      {
        image: {
          src: "/dokumenti/krajnji-korisnici/filesender/filesender.png",
          alt: "AMRES FileSender large file transfer service",
          href: "/dokumenti/krajnji-korisnici/filesender/filesender.png",
        },
      },
      {
        heading: "How FileSender works",
        paragraphs: [
          "The service is available at [https://filesender.amres.ac.rs](https://filesender.amres.ac.rs). Sign in with the digital identity issued by your institution, or with a voucher received from another AMRES end user.",
          "The service is available to end users whose institution has enabled sign-in through the [iAMRES Identity Federation](/usluge/iamres-federacija). If a recipient cannot sign in to FileSender, an AMRES end user can issue them a voucher to send a file.",
          "Choose a file or archive and enter the recipient's email address. The file is temporarily stored on a server in the AMRES data centre, and the recipient receives an automatically generated email with a download link. Sending requires a browser that supports Adobe Flash or HTML5; downloading does not require this support.",
          "For step-by-step instructions, see the [AMRES FileSender user guide](/dokumenti/krajnji-korisnici/filesender/uputstvo_za_koriscenje_amres_filesender_usluge.pdf).",
          "Files are stored temporarily and are deleted even if the recipient has not downloaded them. See the [FileSender technical details](#tehnicke_karakteristike_filesender_usluge).",
        ],
      },
      {
        heading: "FileSender technical details",
        id: "tehnicke_karakteristike_filesender_usluge",
        paragraphs: ["The following limits apply, in accordance with the capacity of the AMRES data centre:"],
        list: [
          "The maximum file size per transfer is 2 GB in a browser that supports Adobe Flash, or 10 GB in a browser that supports HTML5.",
          "Files are deleted and vouchers expire after a maximum of 14 days.",
          "A transfer can have up to 100 recipients. Separate email addresses with a semicolon (;).",
          "A user can send one file per transfer. To send multiple files, first package them into an archive.",
        ],
      },
      {
        heading: "Terms of use",
        paragraphs: [
          "FileSender must be used in accordance with the [AMRES FileSender Terms of Use](/dokumenti/krajnji-korisnici/filesender/uslovi_koriscenja_amres_filesender_usluge.pdf).",
          "Check whether your institution has enabled access in the [list of iAMRES users and services](/institucije/iamres-federacija-identiteta).",
        ],
      },
    ],
    features: ["Transfers of up to 10 GB", "Up to 100 recipients per transfer", "Vouchers for recipients without iAMRES access"],
    eligibility: "AMRES end users whose institution has enabled access through the iAMRES Identity Federation. A voucher can be issued to people who cannot sign in.",
    steps: [
      "Sign in to FileSender with your institution's digital identity or a voucher.",
      "Choose one file or archive and enter the recipient's email address.",
      "The recipient receives an email with a download link. The file is deleted when its storage period expires.",
    ],
    external: { label: "Open FileSender", href: "https://filesender.amres.ac.rs/" },
  },
  "forum-za-administratore": { title: "Forum for AMRES administrators", short: "A place for technical contacts to share knowledge and experience." },
  "klijentski-sertifikati": {
    title: "Client certificates",
    short: "Client certificates support authentication, data integrity and confidentiality, especially for email.",
    description: [
      "To deliver data or information securely to its recipient, a secure communication channel is needed. Client certificates support authentication of the communicating parties, data integrity and confidentiality. They are commonly used in email to verify the parties' identities and encrypt messages.",
      "Digital client certificates must be issued by a certification authority trusted by end users and software providers. A typical use is digitally signing an email. The signature confirms who sent the message and that it has not been changed. The recipient's email client, such as Microsoft Outlook or Mozilla Thunderbird, must trust the certificate to recognize the signature as valid.",
    ],
    content: [
      {
        heading: "TCS service for issuing digital client certificates",
        paragraphs: [
          "In cooperation with GÉANT, AMRES offers digital SSL/TLS certificates to AMRES users entitled to use domains under ac.rs, edu.rs and gov.rs. GÉANT has an agreement with the certification authority HARICA to offer an unlimited number of certificates to European academic networks. The service is called TCS (Trusted Certificate Service).",
          "GÉANT and HARICA established the intermediate certification authority GÉANT OV TL, which issues and signs TCS SSL/TLS certificates. Its certificate is signed by the root authority HARICA TLS RSA Root CA 2021, which is preinstalled in the most widely used operating systems, email clients and web browsers. This forms a chain of trust recognized by many software and operating-system providers.",
          "AMRES users can obtain the following certificate types through TCS:",
        ],
        list: [
          "Single-domain server certificate with organization validation (OV SSL).",
          "Multi-domain server certificate with organization validation (OV Multi-Domain).",
          "Wildcard server certificate covering all subdomains of one domain, with organization validation (OV Wildcard).",
          "Client email certificate for encryption and signing (S/MIME email only, IV+OV).",
          "Grid certificates.",
        ],
      },
      {
        paragraphs: [
          "AMRES end users may request an unlimited number of client certificates if their organization has been validated as an AMRES user and its TCS administrator has signed in to the portal and validated the domain. When obtaining certificates, please follow the [TCS Administrator Guide](/dokumenti/institucije/digitalni-sertifikati/tcs2025/Uputstvo_za_TCS_administratore.pdf).",
        ],
      },
    ],
    features: [],
    eligibility: "",
    steps: [],
  },
  "medija-portal": {
    title: "Media portal",
    short: "A public multimedia service for publishing, streaming and archiving video and audio content for the academic community.",
    description: [
      "The [RCUB Media Portal](http://media.rcub.bg.ac.rs/) is a multimedia service for publishing video and audio material relevant to Serbia's academic community. It supports live streaming of events to AMRES users and archiving recordings for later viewing (video on demand).",
    ],
    content: [
      {
        paragraphs: [
          "The RCUB Media Portal is a publicly accessible multimedia service for research and education. It supports live streaming and archiving of guest lectures, seminars, conferences and similar events organized by University of Belgrade member institutions and other AMRES users. This makes academic events available to AMRES end users in more distant cities and supports the use of AMRES services in education and research.",
          "If you are interested in an academic event being streamed live, follow it through the RCUB Media Portal. Previously recorded events remain available for later viewing.",
        ],
        image: {
          src: "/images/services/media-portal/rcub-media.svg",
          alt: "RCUB Media Portal for academic events",
        },
      },
    ],
  },
  elearning: { title: "eLearning", short: "Online learning services for the academic community." },
  "elearning-krajnji-korisnici": {
    title: "RCUB eLearning service",
    short: "The RCUB eLearning service supports creating and managing online courses.",
    description: [
      "Modernizing teaching, promoting new educational technologies, and improving the use of information and communication technologies (ICT) in study programmes are the main goals of the [eLearning service of the University of Belgrade Computer Centre – RCUB](http://rcub.bg.ac.rs/usluge/elearning.html), which is based on the MOODLE platform.",
    ],
    content: [
      { image: { src: "/images/services/elearning/elearning.png", alt: "RCUB eLearning service" } },
      {
        paragraphs: [
          "By providing the eLearning platform, RCUB integrates the core concepts and principles of electronic learning at the University of Belgrade and across Serbia's academic community.",
          "AMRES end users can use the RCUB eLearning service to create and follow online courses. This helps modernize teaching and improve the delivery of study programmes.",
        ],
      },
      {
        heading: "The platform includes many activities:",
        list: ["forums", "glossaries of terms and expressions", "wiki pages", "surveys", "feedback submission"],
      },
      {
        paragraphs: [
          "Teachers can organize their courses as needed. The platform lets them exchange information with students and monitor their work through a wide range of service features. Students can learn and develop actively through different forms of interaction with teachers, as well as communicate with one another and share useful information and knowledge.",
          "Course materials and other useful information are always available, supporting course attendance and quality education. Teachers can enrol students, administrators can add them automatically, or students can enrol themselves. Teachers can also monitor and assess students' work through the eLearning platform.",
        ],
      },
    ],
  },
  helpdesk: { title: "Helpdesk", short: "Technical support for AMRES users." },
  "filtriranje-saobracaja": { title: "Traffic filtering", short: "Network traffic filtering to protect AMRES users and infrastructure." },
  "multipoint-video-konferencije": { title: "Multipoint video conferencing", short: "Connect multiple participants in a single video conference." },
  infrastruktura: { title: "AMRES infrastructure", short: "The research and education network of the Republic of Serbia." },
};

export const englishEvents: Record<string, Partial<Pick<AmresEvent, "title" | "dateLabel" | "time" | "location" | "description" | "details" | "resourceLinks" | "agenda">>> = {
  "iamres-trening2": {
    title: "iAMRES training",
    dateLabel: "22 and 23 December 2025",
    time: "10:00–17:00",
    location: "AMRES, Bulevar kralja Aleksandra 90, mezzanine, Belgrade",
    description: "A theoretical and practical training session for AMRES user administrators on implementing the iAMRES service.",
    details: [
      "The Identity Federation greatly simplifies cross-institutional access to web services. Within the Identity Federation, each user has a single digital identity (a username, password and other personal information) provided by their home institution. Users can use that identity to access services offered through the Federation. Institutions that provide digital identities are called Identity Providers, while institutions that offer resources are called Service Providers; together they form the iAMRES Identity Federation.",
      "The iAMRES service gives end users access to a wide range of other services that may benefit professors, researchers and students. Institutions that are AMRES users are encouraged to join the iAMRES Identity Federation. See the [list of services available through the federation](/institucije/iamres-federacija-identiteta).",
      "An AMRES user wishing to use iAMRES can set up its own Identity Provider authentication server. AMRES has prepared instructions for implementing an Identity Provider and a digital identity directory for end users: [Shibboleth instructions](https://docs.amres.ac.rs/uputstva/shibboleth/shibboleth/) and [LDAP instructions](https://docs.amres.ac.rs/uputstva/ldap/LDAP_debian_ubuntu/).",
      "This training aims to increase the number of institutions connected to the iAMRES service. It is intended for AMRES user administrators and includes theoretical and practical sessions. Please bring your computer for the practical session. Participants will receive all materials needed for the exercises. For further information, contact [helpdesk@amres.ac.rs](mailto:helpdesk@amres.ac.rs).",
    ],
    agenda: [
      { time: "10:00–11:00", title: "Introduction" },
      { time: "11:00–11:30", title: "Break" },
      { time: "11:30–13:30", title: "Implementing an OpenLDAP directory for end-user digital identities" },
      { time: "13:30–15:00", title: "Break" },
      { time: "15:00–17:00", title: "Implementing Shibboleth for SAML authentication" },
    ],
  },
};

export const englishNews: Record<string, Partial<Pick<NewsItem, "title" | "excerpt" | "body" | "links">>> = {
  "ministar-ristic-posetio-amres": {
    title: "Minister Dejan Ristić visits the Academic Network of the Republic of Serbia",
    excerpt: "The Minister of Information and Telecommunications met with AMRES representatives to discuss infrastructure development, educational services and connected schools.",
    body: [
      "Dejan Ristić, Minister of Information and Telecommunications in the Government of Serbia, visited the Academic Network of the Republic of Serbia and met with AMRES Acting Director Bojan Jakovljević.",
      "During a cordial and open discussion, they emphasized their commitment to working together on telecommunications infrastructure and innovative solutions that will benefit the entire academic community in the Republic of Serbia.",
      "The meeting highlighted the increased funding allocated to the Academic Network in the 2025 budget for maintenance and development. A new programme has also been approved to improve ICT service capacity for schools and other educational institutions, with RSD 270 million allocated over the next three years. An additional RSD 50 million has been earmarked for improving the capacity and services of cultural institutions next year.",
      "The Minister was presented with data showing that around 24,000 wireless access points are connected to the Academic Network across more than 2,000 locations throughout the Republic of Serbia. This makes the popular eduroam service available to end users, providing free internet access for the research and academic community. Serbia ranks third in Europe and fifth in the world by the number of eduroam locations.",
      "The participants also highlighted the importance of the Connected Schools projects, through which more than 3,800 primary and secondary school buildings in Serbia have been connected to fast optical internet via the AMRES network. These sites include 35,000 classrooms serving more than 730,000 pupils and over 100,000 teachers.",
      "Minister Ristić and Acting Director Bojan Jakovljević agreed to continue their close cooperation to further strengthen the institution and expand AMRES ICT services and connectivity with national and international networks.",
    ],
  },
  "eduroam-na-preko-2000-lokacija": {
    title: "eduroam available at more than 2,000 locations",
  },
  "novi-amres-link": {
    title: "Belgrade becomes a hub for the pan-European academic network in South-East Europe",
  },
  "kapacitet-indjija-sabac": {
    title: "Increased capacity on the Inđija–Ruma–Sremska Mitrovica–Šabac links",
  },
  "kapacitet-kraljevo-novi-pazar": {
    title: "Increased capacity on the Kraljevo–Raška–Novi Pazar links",
  },
  "kapacitet-geant-link": {
    title: "Increased capacity of the link to the European academic network GÉANT",
  },
  "iamres-edugain": {
    title: "The iAMRES Identity Federation joins the eduGAIN project",
  },
  "geant-see-user-forum": {
    title: "GÉANT SEE User Forum in Belgrade",
  },
  "obavestenje-vpn": {
    title: "Notice about the AMRES VPN service",
  },
  "planirani-radovi-beograd": {
    title: "Planned maintenance at the Belgrade access point",
  },
  "skole-povezivanje": {
    title: "Connection of primary and secondary schools continues",
  },
  "csirt-radionica": {
    title: "Security workshop for network administrators",
  },
};

export const englishHomeStats = [
  { label: "AMRES users", sub: "institutions, faculties and schools" },
  { label: "End users", sub: "students, pupils, teachers, professors and researchers" },
  { label: "eduroam users", sub: "institutions using the eduroam service" },
  { label: "Issued certificates", sub: "digital certificates for secure operation" },
  { label: "Registered domains", sub: "academic .ac.rs and .ак.срб domains" },
] as const;

export const englishHomeInfraPoints = [
  { title: "High-performance optical network", text: "Multi-gigabit transmission capacity connecting faculties, institutes and campuses." },
  { title: "Connected academic and research institutions", text: "An integrated communications platform connecting 50 cities." },
  { title: "International network connectivity", text: "Direct connection to the global research and education community." },
  { title: "Access to the European GÉANT network", text: "Equal participation for Serbian researchers in international research projects." },
] as const;

export const englishHomePlatforms: Record<string, { name: string; text: string; cta: string }> = {
  "eduroam.amres.ac.rs": {
    name: "eduroam",
    text: "Find the latest eduroam information, device setup guides and the access point map.",
    cta: "Visit the eduroam portal",
  },
  "registar.ac.rs": {
    name: "Domain Registry",
    text: "Register and manage official academic ac.rs and ак.срб domains for your institution.",
    cta: "Visit the Domain Registry",
  },
  "cbp.rcub.bg.ac.rs": {
    name: "AMRES CBP",
    text: "Explore AMRES policies, technical standards, documents and good practice recommendations.",
    cta: "Open the CBP portal",
  },
};
