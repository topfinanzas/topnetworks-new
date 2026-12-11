import type { Lang } from "./home-i18n";

/* ------------------------------------------------------------------ */
/*  Legal texts for www.topnetworks.co: Terms and Privacy (es/en/pt).  */
/*  Plain strings only: no HTML or markdown inside the content.        */
/* ------------------------------------------------------------------ */

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

/* ============================== TERMS ============================== */

const termsEs: LegalDoc = {
  title: "Términos y condiciones",
  updated: "Última actualización: 10 de diciembre de 2026",
  intro:
    "Estos términos y condiciones regulan el uso del sitio www.topnetworks.co y la relación inicial con quienes se interesan en los servicios de Top Networks Inc., incluido su programa piloto. Léelos con atención antes de usar el sitio o enviarnos una solicitud.",
  sections: [
    {
      heading: "1. Aceptación",
      paragraphs: [
        "Al acceder al sitio, navegarlo o enviar el formulario de contacto, aceptas estos términos. Si no estás de acuerdo, no uses el sitio.",
        "Si usas el sitio en nombre de una empresa, declaras que tienes facultades para aceptar estos términos en su nombre.",
        "La participación en el programa piloto y el uso de los servicios se rigen además por el acuerdo de socio o de piloto que firmemos contigo. Si hay una contradicción, prevalece ese acuerdo.",
      ],
    },
    {
      heading: "2. Quiénes somos",
      paragraphs: [
        "Top Networks Inc. («Top Networks» o «nosotros») es una empresa de tecnología publicitaria (ad tech) constituida en la República de Panamá, con sede en Ciudad de Panamá.",
        "Puedes escribirnos a top.admin@topnetworks.co.",
        "En Brasil trabajamos con un socio, High Stakes Network (São Paulo), para contenido en portugués, SEO y relación con medios digitales (publishers).",
      ],
    },
    {
      heading: "3. Descripción del sitio y de los servicios",
      paragraphs: [
        "Este sitio presenta la tecnología de video con inteligencia artificial (IA) de Top Networks para Latinoamérica hispanohablante y Brasil, y permite pedir información o unirse al programa piloto.",
        "TOP Genius es nuestra propia infraestructura de agentes de IA (Video Genius, Magic Banner Creator, Campaign Generator y Email Genius). Convierte artículos, páginas de producto y series de nuestros socios en video vertical y de formato corto narrado en español y portugués, y genera creatividades publicitarias verticales (9:16) y omnicanal a partir de los activos de marca.",
        "Las apps se integran mediante un SDK. Los socios cuentan con un panel y una API de reportes con reproducciones, finalización, tiempo en página, interacción y videos creados.",
        "Nuestras soluciones son:",
      ],
      bullets: [
        "Formatos publicitarios para microdramas y series verticales: anuncios con recompensa para desbloquear episodios y pre-roll y mid-roll verticales, en apps y en web móvil.",
        "Un reproductor de video vertical deslizable para páginas móviles, que se instala con una sola etiqueta (tag) de JavaScript y muestra anuncios 9:16 a pantalla completa entre clips.",
        "Conversión de contenido en video con IA para sitios de contenido y tiendas en línea.",
      ],
    },
    {
      heading: "4. Programa piloto",
      paragraphs: [
        "El programa piloto está abierto. Para participar, envía el formulario del sitio. Cada solicitud pasa por la revisión descrita en la sección 5 antes de la incorporación, así que enviarla no garantiza la admisión.",
        "Durante el piloto conservas tu configuración publicitaria actual y el control total de tu propia monetización. Top Networks no la toca.",
        "La monetización gestionada para una red más amplia es una fase posterior y no hace parte del piloto.",
        "El piloto es una etapa de prueba. No garantizamos resultados, audiencias, ingresos ni ningún desempeño comercial específico.",
        "Las condiciones particulares de cada piloto, incluido el uso de lo que se genere y el tratamiento de los datos, se fijan en el acuerdo de piloto o de socio.",
      ],
    },
    {
      heading: "5. Obligaciones del socio y uso aceptable",
      paragraphs: [
        "Como socio (sitio, app o serie) te comprometes a:",
      ],
      bullets: [
        "Usar los servicios solo con contenido lícito.",
        "Tener los derechos o autorizaciones necesarios sobre el contenido, las marcas y los activos que nos entregas.",
        "No generar, comprar ni permitir tráfico inválido: clics, reproducciones o impresiones automatizadas, fraudulentas o artificiales.",
        "Aceptar la revisión de contenido y de ajuste a políticas antes de la incorporación, y las revisiones mensuales de tráfico inválido y de calidad publicitaria.",
        "Informar a tus propios usuarios finales y obtener los consentimientos que exija tu ley, como se explica en la Política de privacidad.",
        "No interferir con el sitio ni con los servicios, ni intentar acceder sin autorización a sistemas, datos o cuentas.",
      ],
    },
    {
      heading: "6. Contenido generado con IA",
      paragraphs: [
        "TOP Genius usa IA para generar videos, narraciones y creatividades a partir de tu contenido. Esos resultados pueden contener errores, imprecisiones u omisiones.",
        "Revisa cada resultado antes de publicarlo. Tú decides qué publicas.",
        "El uso de los resultados generados se rige por el acuerdo de piloto o de socio.",
      ],
    },
    {
      heading: "7. Propiedad intelectual",
      paragraphs: [
        "Los derechos sobre tu contenido (artículos, páginas de producto, series, marcas y demás activos) siguen siendo tuyos.",
        "Al entregarnos contenido, nos autorizas a procesarlo solo para prestarte los servicios, en los términos de tu acuerdo.",
        "TOP Genius, la plataforma, el reproductor, el SDK y el sitio, con sus textos, diseño, software y marcas, pertenecen a Top Networks. No puedes copiarlos, modificarlos ni usarlos comercialmente sin nuestra autorización previa y por escrito.",
      ],
    },
    {
      heading: "8. Enlaces y servicios de terceros",
      paragraphs: [
        "El sitio puede incluir enlaces a sitios de terceros. Los incluimos por conveniencia: no implican respaldo y no respondemos por su contenido ni por sus prácticas.",
        "Para operar usamos proveedores externos, como Google Cloud (alojamiento del sitio) y EmailJS (entrega por correo electrónico de los mensajes del formulario). La Política de privacidad explica qué datos reciben.",
      ],
    },
    {
      heading: "9. Exención de garantías",
      paragraphs: [
        "El sitio y los servicios del piloto se ofrecen «tal cual» y «según disponibilidad». Están en evolución y pueden cambiar, interrumpirse o tener fallas.",
        "La información del sitio es general e informativa. No es una oferta vinculante ni asesoría profesional.",
        "En la medida en que la ley lo permita, no damos garantías expresas ni implícitas de resultados, de ingresos, de disponibilidad continua ni de ausencia de errores.",
      ],
    },
    {
      heading: "10. Limitación de responsabilidad",
      paragraphs: [
        "En la medida máxima que permita la ley aplicable, Top Networks no responde por daños indirectos, incidentales, especiales o consecuentes, ni por lucro cesante o pérdida de ingresos, datos u oportunidades de negocio, derivados del uso del sitio o de los servicios, o de no poder usarlos.",
        "Tampoco respondemos por el contenido que publiques ni por los servicios de terceros.",
        "Nada en estos términos excluye la responsabilidad que la ley no permite excluir.",
      ],
    },
    {
      heading: "11. Cambios a estos términos",
      paragraphs: [
        "Podemos actualizar estos términos para reflejar cambios en el sitio, en los servicios o en la ley. Publicaremos la nueva versión en esta página con su fecha de actualización.",
        "Si sigues usando el sitio después de la publicación, aceptas la versión vigente.",
      ],
    },
    {
      heading: "12. Ley aplicable y jurisdicción",
      paragraphs: [
        "Estos términos se rigen por las leyes de la República de Panamá.",
        "Cualquier controversia se someterá a los jueces y tribunales competentes de la República de Panamá, salvo que una norma imperativa disponga otra cosa. Antes de acudir a ellos, te invitamos a escribirnos para buscar una solución directa.",
      ],
    },
    {
      heading: "13. Contacto",
      paragraphs: [
        "Si tienes preguntas sobre estos términos, escríbenos a top.admin@topnetworks.co.",
        "Top Networks Inc. · Ciudad de Panamá, Panamá · www.topnetworks.co",
      ],
    },
  ],
};

const termsEn: LegalDoc = {
  title: "Terms and Conditions",
  updated: "Last updated: December 10, 2026",
  intro:
    "These terms and conditions govern the use of the website www.topnetworks.co and the initial relationship with anyone interested in the services of Top Networks Inc., including its pilot program. Please read them carefully before using the site or sending us a request.",
  sections: [
    {
      heading: "1. Acceptance",
      paragraphs: [
        "By accessing or browsing the site, or by submitting the contact form, you accept these terms. If you do not agree, do not use the site.",
        "If you use the site on behalf of a company, you confirm that you are authorized to accept these terms on its behalf.",
        "Participation in the pilot program and use of the services are also governed by the partner or pilot agreement we sign with you. If there is a conflict, that agreement prevails.",
      ],
    },
    {
      heading: "2. Who we are",
      paragraphs: [
        "Top Networks Inc. (\"Top Networks\" or \"we\") is an ad tech company incorporated in the Republic of Panama, headquartered in Panama City.",
        "You can write to us at top.admin@topnetworks.co.",
        "In Brazil we work with a partner, High Stakes Network (São Paulo), for Portuguese content, SEO and publisher relationships.",
      ],
    },
    {
      heading: "3. Description of the site and services",
      paragraphs: [
        "This site presents Top Networks' AI video technology for Spanish-speaking Latin America and Brazil, and lets you request information or join the pilot program.",
        "TOP Genius is our own AI agent infrastructure (Video Genius, Magic Banner Creator, Campaign Generator and Email Genius). It turns our partners' articles, product pages and series into vertical and short-form narrated video in Spanish and Portuguese, and generates vertical (9:16) and omnichannel ad creatives from brand assets.",
        "Apps integrate via an SDK. Partners get a dashboard and a reporting API with plays, completion, time on page, engagement and videos created.",
        "Our solutions are:",
      ],
      bullets: [
        "Ad formats for microdramas and vertical series: rewarded ads to unlock episodes and vertical pre-roll and mid-roll, in apps and on mobile web.",
        "A swipeable vertical video player for mobile pages, installed with a single JavaScript tag, showing full-screen 9:16 ads between clips.",
        "AI content-to-video for content sites and online stores.",
      ],
    },
    {
      heading: "4. Pilot program",
      paragraphs: [
        "The pilot program is open. To take part, submit the form on the site. Every request goes through the review described in section 5 before onboarding, so submitting it does not guarantee admission.",
        "During the pilot you keep your current ad setup and full control of your own monetization. Top Networks does not touch it.",
        "Managed monetization for a wider network is a later phase and is not part of the pilot.",
        "The pilot is a trial stage. We do not guarantee results, audiences, revenue or any specific business performance.",
        "The specific conditions of each pilot, including the use of what is generated and the processing of data, are set out in the pilot or partner agreement.",
      ],
    },
    {
      heading: "5. Partner obligations and acceptable use",
      paragraphs: [
        "As a partner (site, app or series) you agree to:",
      ],
      bullets: [
        "Use the services only with lawful content.",
        "Hold the rights or permissions needed over the content, brands and assets you provide to us.",
        "Not generate, buy or allow invalid traffic: automated, fraudulent or artificial clicks, plays or impressions.",
        "Accept the content and policy-fit review before onboarding, and the monthly invalid-traffic and ad-quality reviews.",
        "Inform your own end users and obtain any consent your law requires, as explained in the Privacy Policy.",
        "Not interfere with the site or the services, or attempt unauthorized access to systems, data or accounts.",
      ],
    },
    {
      heading: "6. AI-generated content",
      paragraphs: [
        "TOP Genius uses AI to generate videos, narration and creatives from your content. These outputs may contain errors, inaccuracies or omissions.",
        "Review every output before publishing it. You decide what you publish.",
        "Use of the generated outputs is governed by the pilot or partner agreement.",
      ],
    },
    {
      heading: "7. Intellectual property",
      paragraphs: [
        "The rights over your content (articles, product pages, series, brands and other assets) remain yours.",
        "By providing content to us, you authorize us to process it only to provide the services to you, under the terms of your agreement.",
        "TOP Genius, the platform, the player, the SDK and the site, including their text, design, software and brands, belong to Top Networks. You may not copy, modify or use them commercially without our prior written permission.",
      ],
    },
    {
      heading: "8. Third-party links and services",
      paragraphs: [
        "The site may include links to third-party websites. We include them for convenience: they do not imply endorsement, and we are not responsible for their content or practices.",
        "To operate we use external providers, such as Google Cloud (site hosting) and EmailJS (e-mail delivery of form messages). The Privacy Policy explains what data they receive.",
      ],
    },
    {
      heading: "9. Disclaimers",
      paragraphs: [
        "The site and the pilot services are provided \"as is\" and \"as available\". They are evolving and may change, be interrupted or have faults.",
        "The information on the site is general and for information only. It is not a binding offer or professional advice.",
        "To the extent permitted by law, we give no express or implied warranty of results, revenue, continuous availability or freedom from errors.",
      ],
    },
    {
      heading: "10. Limitation of liability",
      paragraphs: [
        "To the fullest extent permitted by applicable law, Top Networks is not liable for indirect, incidental, special or consequential damages, or for lost profits or loss of revenue, data or business opportunities, arising from the use of, or inability to use, the site or the services.",
        "Nor are we liable for the content you publish or for third-party services.",
        "Nothing in these terms excludes liability that cannot be excluded by law.",
      ],
    },
    {
      heading: "11. Changes to these terms",
      paragraphs: [
        "We may update these terms to reflect changes to the site, the services or the law. We will publish the new version on this page with its update date.",
        "If you keep using the site after publication, you accept the version in force.",
      ],
    },
    {
      heading: "12. Governing law and jurisdiction",
      paragraphs: [
        "These terms are governed by the laws of the Republic of Panama.",
        "Any dispute will be submitted to the competent courts of the Republic of Panama, unless a mandatory rule provides otherwise. Before going to court, we invite you to write to us to seek a direct solution.",
      ],
    },
    {
      heading: "13. Contact",
      paragraphs: [
        "If you have questions about these terms, write to us at top.admin@topnetworks.co.",
        "Top Networks Inc. · Panama City, Panama · www.topnetworks.co",
      ],
    },
  ],
};

const termsPt: LegalDoc = {
  title: "Termos e condições",
  updated: "Última atualização: 10 de dezembro de 2026",
  intro:
    "Estes termos e condições regulam o uso do site www.topnetworks.co e a relação inicial com quem se interessa pelos serviços da Top Networks Inc., incluindo o seu programa piloto. Leia com atenção antes de usar o site ou nos enviar uma solicitação.",
  sections: [
    {
      heading: "1. Aceitação",
      paragraphs: [
        "Ao acessar ou navegar pelo site, ou ao enviar o formulário de contato, você aceita estes termos. Se não concordar, não use o site.",
        "Se você usa o site em nome de uma empresa, declara que tem poderes para aceitar estes termos em nome dela.",
        "A participação no programa piloto e o uso dos serviços também são regidos pelo acordo de parceiro ou de piloto que firmarmos com você. Em caso de conflito, prevalece esse acordo.",
      ],
    },
    {
      heading: "2. Quem somos",
      paragraphs: [
        "A Top Networks Inc. (\"Top Networks\" ou \"nós\") é uma empresa de tecnologia publicitária (ad tech) constituída na República do Panamá, com sede na Cidade do Panamá.",
        "Você pode nos escrever em top.admin@topnetworks.co.",
        "No Brasil trabalhamos com um parceiro, a High Stakes Network (São Paulo), para conteúdo em português, SEO e relacionamento com publishers.",
      ],
    },
    {
      heading: "3. Descrição do site e dos serviços",
      paragraphs: [
        "Este site apresenta a tecnologia de vídeo com inteligência artificial (IA) da Top Networks para a América Latina de língua espanhola e o Brasil, e permite pedir informações ou participar do programa piloto.",
        "O TOP Genius é a nossa própria infraestrutura de agentes de IA (Video Genius, Magic Banner Creator, Campaign Generator e Email Genius). Ele transforma artigos, páginas de produto e séries dos nossos parceiros em vídeo vertical e de formato curto narrado em espanhol e português, e gera criativos publicitários verticais (9:16) e omnichannel a partir dos materiais de marca.",
        "Os apps se integram por meio de um SDK. Os parceiros contam com um painel e uma API de relatórios com plays, conclusão, tempo na página, engajamento e vídeos criados.",
        "Nossas soluções são:",
      ],
      bullets: [
        "Formatos de anúncio para microdramas e séries verticais: anúncios premiados para desbloquear episódios e pre-roll e mid-roll verticais, em apps e na web móvel.",
        "Um player de vídeo vertical deslizável para páginas móveis, instalado com uma única tag JavaScript, que exibe anúncios 9:16 em tela cheia entre os clipes.",
        "Conversão de conteúdo em vídeo com IA para sites de conteúdo e lojas online.",
      ],
    },
    {
      heading: "4. Programa piloto",
      paragraphs: [
        "O programa piloto está aberto. Para participar, envie o formulário do site. Cada solicitação passa pela revisão descrita na seção 5 antes da integração, então o envio não garante a admissão.",
        "Durante o piloto você mantém a sua configuração de anúncios atual e o controle total da sua própria monetização. A Top Networks não mexe nela.",
        "A monetização gerenciada para uma rede mais ampla é uma fase posterior e não faz parte do piloto.",
        "O piloto é uma etapa de teste. Não garantimos resultados, audiências, receitas nem nenhum desempenho comercial específico.",
        "As condições específicas de cada piloto, incluindo o uso do que for gerado e o tratamento dos dados, são definidas no acordo de piloto ou de parceiro.",
      ],
    },
    {
      heading: "5. Obrigações do parceiro e uso aceitável",
      paragraphs: [
        "Como parceiro (site, app ou série), você se compromete a:",
      ],
      bullets: [
        "Usar os serviços apenas com conteúdo lícito.",
        "Ter os direitos ou autorizações necessários sobre o conteúdo, as marcas e os materiais que nos entrega.",
        "Não gerar, comprar nem permitir tráfego inválido: cliques, plays ou impressões automatizados, fraudulentos ou artificiais.",
        "Aceitar a revisão de conteúdo e de adequação às políticas antes da integração, e as revisões mensais de tráfego inválido e de qualidade dos anúncios.",
        "Informar os seus próprios usuários finais e obter os consentimentos que a sua lei exigir, como explica a Política de privacidade.",
        "Não interferir no site nem nos serviços, nem tentar acessar sem autorização sistemas, dados ou contas.",
      ],
    },
    {
      heading: "6. Conteúdo gerado por IA",
      paragraphs: [
        "O TOP Genius usa IA para gerar vídeos, narrações e criativos a partir do seu conteúdo. Esses resultados podem conter erros, imprecisões ou omissões.",
        "Revise cada resultado antes de publicá-lo. Você decide o que publica.",
        "O uso dos resultados gerados é regido pelo acordo de piloto ou de parceiro.",
      ],
    },
    {
      heading: "7. Propriedade intelectual",
      paragraphs: [
        "Os direitos sobre o seu conteúdo (artigos, páginas de produto, séries, marcas e demais materiais) continuam sendo seus.",
        "Ao nos entregar conteúdo, você nos autoriza a processá-lo apenas para prestar os serviços a você, nos termos do seu acordo.",
        "O TOP Genius, a plataforma, o player, o SDK e o site, com seus textos, design, software e marcas, pertencem à Top Networks. Você não pode copiá-los, modificá-los nem usá-los comercialmente sem a nossa autorização prévia e por escrito.",
      ],
    },
    {
      heading: "8. Links e serviços de terceiros",
      paragraphs: [
        "O site pode incluir links para sites de terceiros. Nós os incluímos por conveniência: não implicam endosso e não respondemos pelo seu conteúdo nem pelas suas práticas.",
        "Para operar usamos fornecedores externos, como o Google Cloud (hospedagem do site) e o EmailJS (entrega por e-mail das mensagens do formulário). A Política de privacidade explica quais dados eles recebem.",
      ],
    },
    {
      heading: "9. Isenção de garantias",
      paragraphs: [
        "O site e os serviços do piloto são oferecidos \"no estado em que se encontram\" e \"conforme disponibilidade\". Estão em evolução e podem mudar, ser interrompidos ou apresentar falhas.",
        "As informações do site são gerais e informativas. Não são uma oferta vinculante nem assessoria profissional.",
        "Na medida em que a lei permitir, não damos garantias expressas nem implícitas de resultados, de receitas, de disponibilidade contínua nem de ausência de erros.",
      ],
    },
    {
      heading: "10. Limitação de responsabilidade",
      paragraphs: [
        "Na máxima medida permitida pela lei aplicável, a Top Networks não responde por danos indiretos, incidentais, especiais ou consequentes, nem por lucros cessantes ou perda de receitas, dados ou oportunidades de negócio, decorrentes do uso do site ou dos serviços, ou da impossibilidade de usá-los.",
        "Também não respondemos pelo conteúdo que você publicar nem por serviços de terceiros.",
        "Nada nestes termos exclui a responsabilidade que a lei não permite excluir.",
      ],
    },
    {
      heading: "11. Alterações destes termos",
      paragraphs: [
        "Podemos atualizar estes termos para refletir mudanças no site, nos serviços ou na lei. Publicaremos a nova versão nesta página com a data de atualização.",
        "Se você continuar usando o site após a publicação, aceita a versão vigente.",
      ],
    },
    {
      heading: "12. Lei aplicável e foro",
      paragraphs: [
        "Estes termos são regidos pelas leis da República do Panamá.",
        "Qualquer controvérsia será submetida aos juízes e tribunais competentes da República do Panamá, salvo se uma norma imperativa dispuser de outra forma. Antes de recorrer a eles, convidamos você a nos escrever para buscar uma solução direta.",
      ],
    },
    {
      heading: "13. Contato",
      paragraphs: [
        "Se tiver dúvidas sobre estes termos, escreva para top.admin@topnetworks.co.",
        "Top Networks Inc. · Cidade do Panamá, Panamá · www.topnetworks.co",
      ],
    },
  ],
};

/* ============================= PRIVACY ============================= */

const privacyEs: LegalDoc = {
  title: "Política de privacidad y tratamiento de datos personales",
  updated: "Última actualización: 10 de diciembre de 2026",
  intro:
    "En esta política te explicamos qué datos personales trata Top Networks Inc. a través de www.topnetworks.co, para qué los usa, con quién los comparte y cómo puedes ejercer tus derechos. Aplica junto con los Términos y condiciones del sitio.",
  sections: [
    {
      heading: "1. Responsable del tratamiento",
      paragraphs: [
        "El responsable del tratamiento de los datos recogidos en este sitio es Top Networks Inc., empresa de tecnología publicitaria (ad tech) constituida en Panamá, con sede en Ciudad de Panamá.",
        "Correo de contacto para temas de privacidad: top.admin@topnetworks.co.",
      ],
    },
    {
      heading: "2. Datos que recogemos en este sitio",
      paragraphs: [
        "Este sitio solo trata los siguientes datos personales:",
      ],
      bullets: [
        "Del formulario de contacto y del programa piloto: tu nombre, tu correo electrónico de trabajo, el sitio web, la app o la serie que representas y tu mensaje.",
        "De tu consentimiento: la casilla de aceptación, la fecha y hora en que lo diste y el idioma de la página.",
        "De los registros (logs) del servidor: datos técnicos, como la dirección IP, el navegador y la fecha y hora del acceso, que pueden guardarse para la seguridad y el funcionamiento del sitio.",
      ],
    },
    {
      heading: "3. Para qué usamos tus datos",
      paragraphs: [
        "Usamos tus datos para:",
      ],
      bullets: [
        "Responder tu mensaje o tu solicitud de información.",
        "Evaluar tu solicitud de ingreso al programa piloto, incluida la revisión de contenido y de ajuste a políticas.",
        "Gestionar la relación comercial que surja, si avanzamos juntos.",
        "Dejar constancia de tu consentimiento.",
        "Proteger el sitio y mantenerlo en funcionamiento.",
      ],
    },
    {
      heading: "4. Bases legales",
      paragraphs: [
        "Tratamos tus datos con base en:",
      ],
      bullets: [
        "Tu consentimiento, que das al marcar la casilla del formulario. Puedes revocarlo cuando quieras; la revocación no afecta el tratamiento hecho antes.",
        "Las medidas precontractuales que nos pides, como evaluar tu ingreso al piloto o preparar un acuerdo.",
        "Nuestro interés legítimo en proteger y operar el sitio y en dar seguimiento a los contactos comerciales, siempre que no prevalezcan tus derechos.",
      ],
    },
    {
      heading: "5. Destinatarios y encargados",
      paragraphs: [
        "Solo compartimos tus datos con quienes los necesitan para las finalidades descritas:",
      ],
      bullets: [
        "EmailJS, servicio de terceros de entrega de correo electrónico, que envía el contenido del formulario a top.admin@topnetworks.co.",
        "Google Cloud, donde está alojado el sitio.",
        "En Brasil, High Stakes Network (São Paulo), nuestro socio, solo cuando haga falta para gestionar un piloto que hayas solicitado.",
        "Autoridades competentes, cuando la ley nos obligue a entregar datos.",
      ],
    },
    {
      heading: "6. Transferencias internacionales",
      paragraphs: [
        "Top Networks tiene sede en Panamá, y nuestros proveedores pueden procesar datos en servidores ubicados fuera de tu país. Por eso tus datos pueden transferirse a otros países, incluido Brasil cuando interviene High Stakes Network.",
        "Hacemos estas transferencias conforme a los requisitos de la ley de protección de datos aplicable.",
      ],
    },
    {
      heading: "7. Conservación",
      paragraphs: [
        "Guardamos los datos del formulario mientras evaluamos una posible relación comercial o mientras esta exista. Después los eliminamos o anonimizamos, salvo que la ley exija conservarlos por más tiempo.",
        "Los registros del servidor se conservan solo el tiempo necesario para la seguridad y el funcionamiento del sitio.",
      ],
    },
    {
      heading: "8. Datos dentro de los servicios",
      paragraphs: [
        "Esta sección aplica a los socios del piloto, no a los visitantes del sitio.",
        "Para generar videos y creatividades, la IA de TOP Genius procesa el contenido que el socio nos entrega.",
        "La etiqueta (tag) o el SDK pueden registrar eventos técnicos de reproducción (reproducciones, finalización, tiempo en página e interacción) para alimentar el panel del socio.",
        "Cada socio es responsable de informar a sus propios usuarios finales y de obtener los consentimientos que exija su ley.",
        "Los roles de cada parte (responsable o encargado), la conservación y las condiciones de seguridad de estos datos se establecen en cada acuerdo de socio o de piloto.",
      ],
    },
    {
      heading: "9. Tus derechos y cómo ejercerlos",
      paragraphs: [
        "Según tu país, aplican, entre otras normas: en Panamá, la Ley 81 de 2019 y su reglamento, el Decreto Ejecutivo 285 de 2021; en Colombia, la Ley 1581 de 2012 y el Decreto 1377 de 2013 (habeas data y tratamiento de datos personales); en México, la ley federal de protección de datos personales en posesión de los particulares; y en Brasil, la Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).",
        "Para ejercer cualquiera de los derechos que se listan abajo, escríbenos a top.admin@topnetworks.co indicando tu nombre, el derecho que quieres ejercer y los datos a los que se refiere. Podemos pedirte información adicional para verificar tu identidad.",
        "Responderemos dentro de los plazos que fije la ley aplicable.",
        "Según la norma que te aplique, tienes derecho a:",
      ],
      bullets: [
        "Acceder a tus datos personales.",
        "Rectificarlos o actualizarlos.",
        "Pedir que los eliminemos.",
        "Oponerte a su tratamiento.",
        "Revocar tu consentimiento.",
        "Pedir su portabilidad, cuando aplique.",
        "Presentar una queja ante la autoridad de protección de datos competente.",
      ],
    },
    {
      heading: "10. Seguridad",
      paragraphs: [
        "Aplicamos medidas técnicas y organizativas razonables para proteger tus datos contra pérdida, uso indebido y acceso no autorizado. El sitio está alojado en Google Cloud.",
        "Ningún sistema es completamente seguro. Si ocurre un incidente que afecte tus datos, actuaremos según lo que exija la ley.",
      ],
    },
    {
      heading: "11. Menores de edad",
      paragraphs: [
        "El sitio y los servicios están dirigidos a empresas. No están dirigidos a menores de edad.",
        "Si crees que un menor nos envió datos personales, escríbenos y los eliminaremos.",
      ],
    },
    {
      heading: "12. Cookies",
      paragraphs: [
        "Las cookies son pequeños archivos de texto que un sitio guarda en tu navegador o dispositivo para recordar información sobre tu visita. Pueden ser propias, si las pone el sitio que visitas, o de terceros, si las pone otro servicio, por ejemplo de analítica o de publicidad.",
        "Hoy este sitio no usa cookies de analítica, de publicidad ni de rastreo.",
        "El idioma que eliges se guarda solo en la dirección (URL) de la página, por ejemplo con #en o #pt, y no en una cookie.",
        "Las fuentes tipográficas se alojan en nuestro propio servidor, así que tu navegador no hace solicitudes a Google Fonts al cargar el sitio.",
        "Puedes configurar tu navegador para bloquear o borrar cookies en cualquier momento.",
        "Si en el futuro el sitio empieza a usar cookies de ese tipo u otras tecnologías similares, actualizaremos esta política y pediremos tu consentimiento cuando la ley lo exija.",
      ],
    },
    {
      heading: "13. Cambios a esta política",
      paragraphs: [
        "Podemos actualizar esta política por cambios en el sitio, en los servicios o en la ley. Publicaremos la nueva versión en esta página con su fecha de actualización.",
        "Si un cambio requiere tu consentimiento según la ley, te lo pediremos.",
      ],
    },
    {
      heading: "14. Contacto",
      paragraphs: [
        "Para cualquier pregunta sobre esta política o sobre tus datos, escríbenos a top.admin@topnetworks.co.",
        "Top Networks Inc. · Ciudad de Panamá, Panamá · www.topnetworks.co",
      ],
    },
  ],
};

const privacyEn: LegalDoc = {
  title: "Privacy and Personal Data Processing Policy",
  updated: "Last updated: December 10, 2026",
  intro:
    "This policy explains what personal data Top Networks Inc. processes through www.topnetworks.co, what it uses that data for, who it shares it with and how you can exercise your rights. It applies together with the site's Terms and Conditions.",
  sections: [
    {
      heading: "1. Data controller",
      paragraphs: [
        "The controller of the data collected on this site is Top Networks Inc., an ad tech company incorporated in Panama and headquartered in Panama City.",
        "Contact e-mail for privacy matters: top.admin@topnetworks.co.",
      ],
    },
    {
      heading: "2. Data we collect on this site",
      paragraphs: [
        "This site only processes the following personal data:",
      ],
      bullets: [
        "From the contact and pilot form: your name, your work e-mail, the website, app or series you represent and your message.",
        "From your consent: the consent checkbox, the date and time you gave it and the page language.",
        "From server logs: technical data, such as IP address, browser and date and time of access, which may be recorded for the security and operation of the site.",
      ],
    },
    {
      heading: "3. What we use your data for",
      paragraphs: [
        "We use your data to:",
      ],
      bullets: [
        "Reply to your message or request for information.",
        "Assess your request to join the pilot program, including the content and policy-fit review.",
        "Manage any business relationship that results, if we move forward together.",
        "Keep a record of your consent.",
        "Protect the site and keep it running.",
      ],
    },
    {
      heading: "4. Legal bases",
      paragraphs: [
        "We process your data on the basis of:",
      ],
      bullets: [
        "Your consent, given by ticking the form checkbox. You can withdraw it at any time; withdrawal does not affect processing carried out before.",
        "Pre-contractual steps you ask us to take, such as assessing your entry into the pilot or preparing an agreement.",
        "Our legitimate interest in protecting and operating the site and following up on business contacts, provided your rights do not override it.",
      ],
    },
    {
      heading: "5. Recipients and processors",
      paragraphs: [
        "We only share your data with those who need it for the purposes described:",
      ],
      bullets: [
        "EmailJS, a third-party e-mail delivery service, which sends the form content to top.admin@topnetworks.co.",
        "Google Cloud, where the site is hosted.",
        "In Brazil, High Stakes Network (São Paulo), our partner, only when needed to manage a pilot you requested.",
        "Competent authorities, when the law requires us to hand over data.",
      ],
    },
    {
      heading: "6. International transfers",
      paragraphs: [
        "Top Networks is headquartered in Panama, and our providers may process data on servers located outside your country. Your data may therefore be transferred to other countries, including Brazil when High Stakes Network is involved.",
        "We carry out these transfers in line with the requirements of the applicable data-protection law.",
      ],
    },
    {
      heading: "7. Retention",
      paragraphs: [
        "We keep form data while we evaluate a possible business relationship or for as long as it exists. After that we delete or anonymize it, unless the law requires us to keep it longer.",
        "Server logs are kept only for as long as needed for the security and operation of the site.",
      ],
    },
    {
      heading: "8. Data inside the services",
      paragraphs: [
        "This section applies to pilot partners, not to visitors of the site.",
        "To generate videos and creatives, the TOP Genius AI processes the content the partner provides to us.",
        "The tag or SDK may record technical playback events (plays, completion, time on page and engagement) to feed the partner dashboard.",
        "Each partner is responsible for informing its own end users and obtaining any consent its law requires.",
        "The roles of each party (controller or processor), retention and security terms for this data are set out in each partner or pilot agreement.",
      ],
    },
    {
      heading: "9. Your rights and how to exercise them",
      paragraphs: [
        "Depending on your country, the applicable rules include: in Panama, Ley 81 de 2019 and its regulation, Decreto Ejecutivo 285 de 2021; in Colombia, Ley 1581 de 2012 and Decreto 1377 de 2013 (habeas data and processing of personal data); in Mexico, the federal law on the protection of personal data held by private parties; and in Brazil, the Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).",
        "To exercise any of the rights listed below, write to us at top.admin@topnetworks.co stating your name, the right you want to exercise and the data it concerns. We may ask for additional information to verify your identity.",
        "We will reply within the time limits set by the applicable law.",
        "Depending on the law that applies to you, you have the right to:",
      ],
      bullets: [
        "Access your personal data.",
        "Rectify or update it.",
        "Ask us to delete it.",
        "Object to its processing.",
        "Withdraw your consent.",
        "Request its portability, where applicable.",
        "Lodge a complaint with the competent data-protection authority.",
      ],
    },
    {
      heading: "10. Security",
      paragraphs: [
        "We apply reasonable technical and organizational measures to protect your data against loss, misuse and unauthorized access. The site is hosted on Google Cloud.",
        "No system is completely secure. If an incident affecting your data occurs, we will act as the law requires.",
      ],
    },
    {
      heading: "11. Minors",
      paragraphs: [
        "The site and the services are aimed at businesses. They are not directed to minors.",
        "If you believe a minor has sent us personal data, write to us and we will delete it.",
      ],
    },
    {
      heading: "12. Cookies",
      paragraphs: [
        "Cookies are small text files that a website stores in your browser or device to remember information about your visit. They can be first-party, when set by the site you visit, or third-party, when set by another service, for example for analytics or advertising.",
        "This site currently uses no analytics, advertising or tracking cookies.",
        "The language you choose is kept only in the page address (URL), for example with #en or #pt, and not in a cookie.",
        "Fonts are hosted on our own server, so your browser makes no requests to Google Fonts when loading the site.",
        "You can set your browser to block or delete cookies at any time.",
        "If the site starts using such cookies or similar technologies in the future, we will update this policy and ask for your consent where the law requires it.",
      ],
    },
    {
      heading: "13. Changes to this policy",
      paragraphs: [
        "We may update this policy due to changes to the site, the services or the law. We will publish the new version on this page with its update date.",
        "If a change requires your consent under the law, we will ask for it.",
      ],
    },
    {
      heading: "14. Contact",
      paragraphs: [
        "For any question about this policy or your data, write to us at top.admin@topnetworks.co.",
        "Top Networks Inc. · Panama City, Panama · www.topnetworks.co",
      ],
    },
  ],
};

const privacyPt: LegalDoc = {
  title: "Política de privacidade e tratamento de dados pessoais",
  updated: "Última atualização: 10 de dezembro de 2026",
  intro:
    "Nesta política explicamos quais dados pessoais a Top Networks Inc. trata por meio do www.topnetworks.co, para que os usa, com quem os compartilha e como você pode exercer os seus direitos. Ela se aplica junto com os Termos e condições do site.",
  sections: [
    {
      heading: "1. Controlador dos dados",
      paragraphs: [
        "O controlador dos dados coletados neste site é a Top Networks Inc., empresa de tecnologia publicitária (ad tech) constituída no Panamá, com sede na Cidade do Panamá.",
        "E-mail de contato para assuntos de privacidade: top.admin@topnetworks.co.",
      ],
    },
    {
      heading: "2. Dados que coletamos neste site",
      paragraphs: [
        "Este site só trata os seguintes dados pessoais:",
      ],
      bullets: [
        "Do formulário de contato e do programa piloto: o seu nome, o seu e-mail de trabalho, o site, o app ou a série que você representa e a sua mensagem.",
        "Do seu consentimento: a caixa de aceite, a data e a hora em que você o deu e o idioma da página.",
        "Dos registros (logs) do servidor: dados técnicos, como endereço IP, navegador e data e hora do acesso, que podem ser guardados para a segurança e o funcionamento do site.",
      ],
    },
    {
      heading: "3. Para que usamos os seus dados",
      paragraphs: [
        "Usamos os seus dados para:",
      ],
      bullets: [
        "Responder à sua mensagem ou ao seu pedido de informações.",
        "Avaliar o seu pedido de entrada no programa piloto, incluindo a revisão de conteúdo e de adequação às políticas.",
        "Gerenciar a relação comercial que surgir, se seguirmos juntos.",
        "Registrar o seu consentimento.",
        "Proteger o site e mantê-lo funcionando.",
      ],
    },
    {
      heading: "4. Bases legais",
      paragraphs: [
        "Tratamos os seus dados com base em:",
      ],
      bullets: [
        "O seu consentimento, dado ao marcar a caixa do formulário. Você pode revogá-lo quando quiser; a revogação não afeta o tratamento feito antes.",
        "Os procedimentos preliminares a um contrato que você nos pede, como avaliar a sua entrada no piloto ou preparar um acordo.",
        "O nosso legítimo interesse em proteger e operar o site e em dar seguimento aos contatos comerciais, desde que os seus direitos não prevaleçam.",
      ],
    },
    {
      heading: "5. Destinatários e operadores",
      paragraphs: [
        "Só compartilhamos os seus dados com quem precisa deles para as finalidades descritas:",
      ],
      bullets: [
        "EmailJS, serviço de terceiros de entrega de e-mail, que envia o conteúdo do formulário para top.admin@topnetworks.co.",
        "Google Cloud, onde o site está hospedado.",
        "No Brasil, a High Stakes Network (São Paulo), nossa parceira, apenas quando necessário para gerenciar um piloto que você solicitou.",
        "Autoridades competentes, quando a lei nos obrigar a entregar dados.",
      ],
    },
    {
      heading: "6. Transferências internacionais",
      paragraphs: [
        "A Top Networks tem sede no Panamá, e os nossos fornecedores podem processar dados em servidores localizados fora do seu país. Por isso, os seus dados podem ser transferidos para outros países, incluindo o Brasil quando a High Stakes Network participa.",
        "Fazemos essas transferências de acordo com os requisitos da lei de proteção de dados aplicável.",
      ],
    },
    {
      heading: "7. Retenção",
      paragraphs: [
        "Guardamos os dados do formulário enquanto avaliamos uma possível relação comercial ou enquanto ela existir. Depois, eles são excluídos ou anonimizados, salvo se a lei exigir que sejam guardados por mais tempo.",
        "Os registros do servidor são guardados apenas pelo tempo necessário para a segurança e o funcionamento do site.",
      ],
    },
    {
      heading: "8. Dados dentro dos serviços",
      paragraphs: [
        "Esta seção se aplica aos parceiros do piloto, não aos visitantes do site.",
        "Para gerar vídeos e criativos, a IA do TOP Genius processa o conteúdo que o parceiro nos entrega.",
        "A tag ou o SDK podem registrar eventos técnicos de reprodução (plays, conclusão, tempo na página e engajamento) para alimentar o painel do parceiro.",
        "Cada parceiro é responsável por informar os seus próprios usuários finais e obter os consentimentos que a sua lei exigir.",
        "Os papéis de cada parte (controlador ou operador), a retenção e as condições de segurança desses dados são definidos em cada acordo de parceiro ou de piloto.",
      ],
    },
    {
      heading: "9. Os seus direitos e como exercê-los",
      paragraphs: [
        "Conforme o seu país, aplicam-se, entre outras normas: no Panamá, a Ley 81 de 2019 e o seu regulamento, o Decreto Ejecutivo 285 de 2021; na Colômbia, a Ley 1581 de 2012 e o Decreto 1377 de 2013 (habeas data e tratamento de dados pessoais); no México, a lei federal de proteção de dados pessoais em posse de particulares; e no Brasil, a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).",
        "Para exercer qualquer um dos direitos listados abaixo, escreva para top.admin@topnetworks.co informando o seu nome, o direito que deseja exercer e os dados a que ele se refere. Podemos pedir informações adicionais para verificar a sua identidade.",
        "Responderemos dentro dos prazos fixados pela lei aplicável.",
        "Conforme a norma que se aplica a você, você tem direito a:",
      ],
      bullets: [
        "Acessar os seus dados pessoais.",
        "Corrigi-los ou atualizá-los.",
        "Pedir que os excluamos.",
        "Opor-se ao seu tratamento.",
        "Revogar o seu consentimento.",
        "Solicitar a sua portabilidade, quando aplicável.",
        "Apresentar uma reclamação à autoridade de proteção de dados competente.",
      ],
    },
    {
      heading: "10. Segurança",
      paragraphs: [
        "Aplicamos medidas técnicas e organizacionais razoáveis para proteger os seus dados contra perda, uso indevido e acesso não autorizado. O site está hospedado no Google Cloud.",
        "Nenhum sistema é totalmente seguro. Se ocorrer um incidente que afete os seus dados, agiremos conforme o que a lei exigir.",
      ],
    },
    {
      heading: "11. Menores de idade",
      paragraphs: [
        "O site e os serviços são voltados para empresas. Não são direcionados a menores de idade.",
        "Se você acredita que um menor nos enviou dados pessoais, escreva para nós e os excluiremos.",
      ],
    },
    {
      heading: "12. Cookies",
      paragraphs: [
        "Cookies são pequenos arquivos de texto que um site guarda no seu navegador ou dispositivo para lembrar informações sobre a sua visita. Podem ser próprios, quando definidos pelo site que você visita, ou de terceiros, quando definidos por outro serviço, por exemplo de análise ou de publicidade.",
        "Hoje este site não usa cookies de análise, de publicidade nem de rastreamento.",
        "O idioma que você escolhe fica guardado apenas no endereço (URL) da página, por exemplo com #en ou #pt, e não em um cookie.",
        "As fontes tipográficas ficam hospedadas no nosso próprio servidor, então o seu navegador não faz solicitações ao Google Fonts ao carregar o site.",
        "Você pode configurar o seu navegador para bloquear ou apagar cookies a qualquer momento.",
        "Se no futuro o site passar a usar cookies desse tipo ou outras tecnologias semelhantes, atualizaremos esta política e pediremos o seu consentimento quando a lei exigir.",
      ],
    },
    {
      heading: "13. Alterações desta política",
      paragraphs: [
        "Podemos atualizar esta política por mudanças no site, nos serviços ou na lei. Publicaremos a nova versão nesta página com a data de atualização.",
        "Se uma mudança exigir o seu consentimento conforme a lei, nós o pediremos.",
      ],
    },
    {
      heading: "14. Contato",
      paragraphs: [
        "Para qualquer dúvida sobre esta política ou sobre os seus dados, escreva para top.admin@topnetworks.co.",
        "Top Networks Inc. · Cidade do Panamá, Panamá · www.topnetworks.co",
      ],
    },
  ],
};

export const TERMS: Record<Lang, LegalDoc> = { es: termsEs, en: termsEn, pt: termsPt };
export const PRIVACY: Record<Lang, LegalDoc> = { es: privacyEs, en: privacyEn, pt: privacyPt };
