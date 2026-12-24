// Tekster på norsk, makedonsk og engelsk. Bruk: t('home.hello', { name })
import { getLocales } from 'expo-localization';

const D = {
  no: {
    'sleep.explore': 'Dra over kurven for å se lydtoppene',
    'sleep.peak': 'Lydtopp kl. {time} · {level}/100', 'sleep.gap': 'Ingen måling her',
    'sleep.sleepRep': '🌙 Søvnrapport', 'sleep.thisNight': 'I natt', 'sleep.lastNight': 'I går natt',
    'sleep.noNight': 'Ingen søvndata ennå. Start søvnmonitoren på iPaden hjemme, så kommer natta hit i morgen tidlig.',
    'sleep.calmNight': 'Rolig natt', 'sleep.sounds': 'lyder', 'sleep.sound1': '1 lyd', 'sleep.coughs': 'hoster', 'sleep.cough1': '1 hoste',
    'sleep.ranFrom': 'Monitoren gikk', 'sleep.noCough': 'ingen hosting', 'sleep.loudestAt': 'høyest kl.', 'sleep.slept': 'Roet seg ca.',
    'sleep.clips': 'Søvnsnakk', 'sleep.noClips': 'Ingen opptak i natt', 'sleep.newClip': 'ny', 'sleep.heard': 'hørt',
    'sleep.clipFail': 'Fikk ikke spilt av klippet. Prøv igjen.',
    'sleep.recHint': 'Søvnmonitoren tar opp 12 sekunder når det blir lyd, så du kan høre hva det var om morgenen.',
    'sleep.keptFor': 'Opptak tas vare på i 14 dager.',
    'sleep.play': 'Spill av', 'sleep.stop': 'Stopp', 'sleep.retry': 'Prøv igjen',
    'sleep.days': 'søn man tir ons tor fre lør',
    'tab.cam': 'Kamera', 'tab.map': 'Kart', 'map.title': 'Kart', 'map.now': 'nå', 'map.minAgo': '{n} min siden', 'map.hAgo': '{n} t siden', 'map.nobody': 'Ingen deler posisjon ennå.', 'map.share': 'Del min posisjon', 'map.sharing': 'Du deler posisjonen din med familien', 'map.notSharing': 'Du deler ikke posisjonen din', 'map.needApproval': 'En voksen i familien må godkjenne at du kan dele posisjon.', 'map.bgInfo': 'Velg «Alltid» når telefonen spør, så oppdateres kartet også når appen er lukket. Bare familien din ser posisjonen.', 'map.approve': 'Barn som kan dele posisjon', 'map.approved': 'Godkjent', 'map.notApproved': 'Ikke godkjent', 'map.kidInfo': 'Barnet må også slå på deling selv på sin enhet. Du kan trekke godkjenningen tilbake når som helst – da slettes posisjonen.', 'map.denied': 'Appen fikk ikke lov til å bruke posisjon. Slå det på i Innstillinger → Familie Hjem → Posisjon.', 'home.seeCal': 'Åpne kalenderen →',
    'tab.home': 'Hjem', 'tab.chat': 'Chat', 'tab.lists': 'Lister', 'tab.cal': 'Kalender', 'tab.stars': 'Stjerner',
    'home.morning': 'God morgen', 'home.day': 'Hei', 'home.evening': 'God kveld',
    'home.call': 'Ring noen', 'home.today': 'I dag og i morgen', 'home.nothing': 'Ingenting i kalenderen.',
    'home.facetime': 'FaceTime', 'home.noFt': 'Legg inn FaceTime under ⚙︎', 'home.invite': 'Inviter familien',
    'home.inviteTxt': 'Bli med i familien! iPhone: last ned appen og skriv inn koden. Gammel iPad, Android eller PC: åpne lenken.',
    'chat.placeholder': 'Skriv en melding', 'chat.empty': 'Ingen meldinger ennå. Si hei! 👋', 'chat.photo': 'Bilde',
    'lists.shop': 'Handleliste', 'lists.todo': 'Gjøremål', 'lists.add': 'Legg til …', 'lists.empty': 'Tom liste',
    'lists.who': 'Hvem?', 'lists.clear': 'Fjern ferdige',
    'cal.title': 'Hva skjer?', 'cal.save': 'Lagre', 'cal.today': 'I dag', 'cal.tomorrow': 'I morgen', 'cal.time': 'Tid (valgfritt), f.eks. 15:30',
    'cal.who': 'Hvem?', 'cal.empty': 'Ingen avtaler fremover', 'cal.q1': 'Henter i barnehagen', 'cal.q2': 'Trening', 'cal.q3': 'Ringe baba og dedo', 'cal.q4': 'Bursdag',
    'stars.of': 'av', 'stars.left': 'mangler', 'stars.done': 'Premien er nådd! 🎉', 'stars.good': 'Bra jobba!', 'stars.prize': 'Premie',
    'stars.goal': 'Hvor mange stjerner trengs?', 'stars.reset': 'Premien er gitt – start på 0', 'stars.noKids': 'Legg til barna under ⚙︎', 'stars.log': 'Siste stjerner',
    'set.title': 'Innstillinger', 'set.me': 'Meg', 'set.name': 'Navn', 'set.lang': 'Språk', 'set.ft': 'FaceTime (telefonnummer eller Apple-ID)',
    'set.family': 'Familien', 'set.famName': 'Navn på familien', 'set.code': 'Invitasjonskode', 'set.share': 'Del invitasjon', 'set.newCode': 'Lag ny kode',
    'set.add': '+ Legg til person', 'set.addKid': '+ Legg til barn', 'set.save': 'Lagre', 'set.delete': 'Slett', 'set.cancel': 'Avbryt', 'set.close': 'Lukk',
    'set.push': 'Varsler', 'set.pushOn': 'Varsler er på ✅', 'set.pushOff': 'Varsler er av – slå dem på i iPhone-innstillingene',
    'set.deleteMe': 'Slett kontoen min', 'set.deleteQ': 'Slette kontoen din? Du forsvinner fra familien på denne enheten.', 'set.avatar': 'Bilde', 'set.role': 'Rolle',
    'role.adult': 'Voksen', 'role.kid': 'Barn', 'role.grand': 'Besteforelder', 'role.home': 'Hjemme-iPad',
    'ob.welcome': 'Familie', 'ob.sub': 'Ring hverandre, chat, lister, kalender og stjerner for barna – for hele familien, på nye og gamle enheter.',
    'ob.create': 'Lag en ny familie', 'ob.join': 'Jeg har en invitasjonskode', 'ob.famName': 'Navn på familien', 'ob.myName': 'Ditt navn',
    'ob.others': 'Hvem flere er i familien?', 'ob.addKid': '+ Barn', 'ob.addGrand': '+ Besteforelder', 'ob.addAdult': '+ Voksen', 'ob.go': 'Lag familien',
    'ob.code': 'Invitasjonskode', 'ob.find': 'Finn familien', 'ob.whoAreYou': 'Hvem er du?', 'ob.newPerson': 'Jeg er ny i familien', 'ob.joinBtn': 'Bli med',
    'ob.back': 'Tilbake', 'ob.badCode': 'Fant ingen familie med den koden', 'ob.notConfigured': 'Appen er ikke koblet til serveren ennå.',
    'lamp.title': 'Lykta', 'lamp.tab': '💡 Lykta', 'lamp.sub': 'Gjør iPaden hjemme om til en lampe. Alle i familien kan styre den.',
    'lamp.on': 'Slå på lykta', 'lamp.off': 'Slå av lykta', 'lamp.mode': 'Hvordan skal den lyse?', 'lamp.color': 'Farge',
    'lamp.calm': '🌙 Rolig', 'lamp.rainbow': '🌈 Regnbue', 'lamp.night': '🛏 Nattlys', 'lamp.party': '🎉 Fest', 'lamp.stars': '✨ Stjernehimmel',
    'lamp.note': 'Skriv en hilsen (valgfritt)', 'lamp.send': 'Send hilsen', 'lamp.from': 'fra',
    'lamp.hint': 'Lykta lyser på hjemme-iPaden. Trykk på skjermen der for å slå den av.', 'lamp.noHome': 'Ingen hjemme-iPad ennå.',
    'tv.title': 'Hva ser vi i kveld?', 'tv.tab': '🍿 I kveld', 'tv.add': 'Foreslå en film eller serie', 'tv.where': 'Hvor? NRK, Netflix, kino …', 'tv.save': 'Foreslå',
    'tv.empty': 'Ingen forslag ennå. Hva har du lyst til å se?', 'tv.vote': 'Stem', 'tv.voted': 'Din stemme', 'tv.votes': '{n} stemmer', 'tv.vote1': '1 stemme', 'tv.noVotes': 'Ingen stemmer ennå',
    'tv.by': 'fra', 'tv.winner': 'Vi ser:', 'tv.tie': 'Det står likt! Stem igjen, eller la en voksen bestemme.', 'tv.waiting': 'Mangler stemme fra {who}', 'tv.allVoted': 'Alle har stemt 🎉',
    'tv.tonight': 'I kveld', 'tv.tomorrowN': 'I morgen', 'tv.clear': 'Start en ny avstemning',
    'err.generic': 'Noe gikk galt. Prøv igjen.', 'err.offline': 'Ingen forbindelse – prøver igjen …',
  },
  mk: {
    'sleep.explore': 'Помини со прст преку графиконот за да ги видиш врвовите',
    'sleep.peak': 'Најгласно во {time} · {level}/100', 'sleep.gap': 'Нема мерење тука',
    'sleep.sleepRep': '🌙 Извештај за спиење', 'sleep.thisNight': 'Ноќва', 'sleep.lastNight': 'Синоќа',
    'sleep.noNight': 'Сè уште нема податоци. Вклучи го мониторот за спиење на iPad дома.',
    'sleep.calmNight': 'Мирна ноќ', 'sleep.sounds': 'звуци', 'sleep.sound1': '1 звук', 'sleep.coughs': 'кашлања', 'sleep.cough1': '1 кашлање',
    'sleep.ranFrom': 'Мониторот работеше', 'sleep.noCough': 'нема кашлање', 'sleep.loudestAt': 'најгласно во', 'sleep.slept': 'Се смири околу',
    'sleep.clips': 'Ноќни снимки', 'sleep.noClips': 'Нема снимки', 'sleep.newClip': 'ново', 'sleep.heard': 'слушнато',
    'sleep.clipFail': 'Снимката не може да се пушти.',
    'sleep.recHint': 'Мониторот снима 12 секунди кога ќе има звук, за да чуеш наутро што било.',
    'sleep.keptFor': 'Снимките се чуваат 14 дена.',
    'sleep.play': 'Пушти', 'sleep.stop': 'Стоп', 'sleep.retry': 'Обиди се повторно',
    'sleep.days': 'нед пон вто сре чет пет саб',
    'tab.cam': 'Камера', 'tab.map': 'Мапа', 'map.title': 'Мапа', 'map.now': 'сега', 'map.minAgo': 'пред {n} мин', 'map.hAgo': 'пред {n} ч', 'map.nobody': 'Никој не споделува локација.', 'map.share': 'Сподели ја мојата локација', 'map.sharing': 'Ја споделуваш локацијата со семејството', 'map.notSharing': 'Не ја споделуваш локацијата', 'map.needApproval': 'Возрасен мора да одобри споделување.', 'map.bgInfo': 'Избери „Секогаш“ за мапата да се ажурира и кога апликацијата е затворена.', 'map.approve': 'Деца што може да споделуваат', 'map.approved': 'Одобрено', 'map.notApproved': 'Не е одобрено', 'map.kidInfo': 'Детето мора и само да го вклучи споделувањето.', 'map.denied': 'Нема дозвола за локација. Вклучи во Поставки.', 'home.seeCal': 'Отвори календар →',
    'tab.home': 'Дома', 'tab.chat': 'Чет', 'tab.lists': 'Листи', 'tab.cal': 'Календар', 'tab.stars': 'Ѕвездички',
    'home.morning': 'Добро утро', 'home.day': 'Здраво', 'home.evening': 'Добра вечер',
    'home.call': 'Повикај некого', 'home.today': 'Денес и утре', 'home.nothing': 'Ништо во календарот.',
    'home.facetime': 'FaceTime', 'home.noFt': 'Додај FaceTime под ⚙︎', 'home.invite': 'Покани го семејството',
    'home.inviteTxt': 'Сподели го кодот, за да ја симнат апликацијата и да се приклучат.',
    'chat.placeholder': 'Напиши порака', 'chat.empty': 'Сè уште нема пораки. Кажи здраво! 👋', 'chat.photo': 'Слика',
    'lists.shop': 'За купување', 'lists.todo': 'Задачи', 'lists.add': 'Додај …', 'lists.empty': 'Празна листа',
    'lists.who': 'Кој?', 'lists.clear': 'Избриши завршени',
    'cal.title': 'Што се случува?', 'cal.save': 'Зачувај', 'cal.today': 'Денес', 'cal.tomorrow': 'Утре', 'cal.time': 'Време (по избор), пр. 15:30',
    'cal.who': 'Кој?', 'cal.empty': 'Нема настани', 'cal.q1': 'Земање од градинка', 'cal.q2': 'Тренинг', 'cal.q3': 'Повик со баба и дедо', 'cal.q4': 'Роденден',
    'stars.of': 'од', 'stars.left': 'уште', 'stars.done': 'Наградата е освоена! 🎉', 'stars.good': 'Браво!', 'stars.prize': 'Награда',
    'stars.goal': 'Колку ѕвездички се потребни?', 'stars.reset': 'Наградата е дадена – од 0', 'stars.noKids': 'Додај ги децата под ⚙︎', 'stars.log': 'Последни ѕвездички',
    'set.title': 'Поставки', 'set.me': 'Јас', 'set.name': 'Име', 'set.lang': 'Јазик', 'set.ft': 'FaceTime (број или Apple-ID)',
    'set.family': 'Семејството', 'set.famName': 'Име на семејството', 'set.code': 'Код за покана', 'set.share': 'Сподели покана', 'set.newCode': 'Нов код',
    'set.add': '+ Додај личност', 'set.addKid': '+ Додај дете', 'set.save': 'Зачувај', 'set.delete': 'Избриши', 'set.cancel': 'Откажи', 'set.close': 'Затвори',
    'set.push': 'Известувања', 'set.pushOn': 'Известувањата се вклучени ✅', 'set.pushOff': 'Известувањата се исклучени – вклучи ги во поставките',
    'set.deleteMe': 'Избриши ја мојата сметка', 'set.deleteQ': 'Да се избрише сметката?', 'set.avatar': 'Слика', 'set.role': 'Улога',
    'role.adult': 'Возрасен', 'role.kid': 'Дете', 'role.grand': 'Баба/дедо', 'role.home': 'Домашен iPad',
    'ob.welcome': 'Семејство', 'ob.sub': 'Повикувајте се, чет, листи, календар и ѕвездички за децата – за целото семејство.',
    'ob.create': 'Направи ново семејство', 'ob.join': 'Имам код за покана', 'ob.famName': 'Име на семејството', 'ob.myName': 'Твоето име',
    'ob.others': 'Кој уште е во семејството?', 'ob.addKid': '+ Дете', 'ob.addGrand': '+ Баба/дедо', 'ob.addAdult': '+ Возрасен', 'ob.go': 'Направи семејство',
    'ob.code': 'Код за покана', 'ob.find': 'Најди го семејството', 'ob.whoAreYou': 'Кој си ти?', 'ob.newPerson': 'Јас сум нов/а', 'ob.joinBtn': 'Приклучи се',
    'ob.back': 'Назад', 'ob.badCode': 'Нема семејство со тој код', 'ob.notConfigured': 'Апликацијата сè уште не е поврзана со серверот.',
    'lamp.title': 'Светилка', 'lamp.tab': '💡 Светилка', 'lamp.sub': 'Направи го iPad-от дома светилка. Секој може да ја менува.',
    'lamp.on': 'Вклучи ја', 'lamp.off': 'Исклучи ја', 'lamp.mode': 'Како да свети?', 'lamp.color': 'Боја',
    'lamp.calm': '🌙 Мирно', 'lamp.rainbow': '🌈 Виножито', 'lamp.night': '🛏 Ноќно светло', 'lamp.party': '🎉 Забава', 'lamp.stars': '✨ Ѕвездено небо',
    'lamp.note': 'Напиши поздрав (по избор)', 'lamp.send': 'Прати поздрав', 'lamp.from': 'од',
    'lamp.hint': 'Светилката свети на домашниот iPad. Допри го екранот таму за да ја исклучиш.', 'lamp.noHome': 'Сè уште нема домашен iPad.',
    'tv.title': 'Што гледаме вечер?', 'tv.tab': '🍿 Вечер', 'tv.add': 'Предложи филм или серија', 'tv.where': 'Каде? NRK, Netflix, кино …', 'tv.save': 'Предложи',
    'tv.empty': 'Сè уште нема предлози. Што сакаш да гледаш?', 'tv.vote': 'Гласај', 'tv.voted': 'Твојот глас', 'tv.votes': '{n} гласа', 'tv.vote1': '1 глас', 'tv.noVotes': 'Сè уште нема гласови',
    'tv.by': 'од', 'tv.winner': 'Гледаме:', 'tv.tie': 'Нерешено! Гласајте пак или нека одлучи возрасен.', 'tv.waiting': 'Недостига глас од {who}', 'tv.allVoted': 'Сите гласаа 🎉',
    'tv.tonight': 'Вечер', 'tv.tomorrowN': 'Утре', 'tv.clear': 'Почни ново гласање',
    'err.generic': 'Нешто тргна наопаку. Пробај пак.', 'err.offline': 'Нема врска – се обидува пак …',
  },
  en: {
    'sleep.explore': 'Slide across the chart to explore sound peaks',
    'sleep.peak': 'Peak at {time} · {level}/100', 'sleep.gap': 'No reading here',
    'sleep.sleepRep': '🌙 Sleep report', 'sleep.thisNight': 'Tonight', 'sleep.lastNight': 'Last night',
    'sleep.noNight': 'No sleep data yet. Start the sleep monitor on the iPad at home.',
    'sleep.calmNight': 'Calm night', 'sleep.sounds': 'sounds', 'sleep.sound1': '1 sound', 'sleep.coughs': 'coughs', 'sleep.cough1': '1 cough',
    'sleep.ranFrom': 'The monitor ran', 'sleep.noCough': 'no coughing', 'sleep.loudestAt': 'loudest at', 'sleep.slept': 'Settled around',
    'sleep.clips': 'Sleep talk', 'sleep.noClips': 'No recordings', 'sleep.newClip': 'new', 'sleep.heard': 'heard',
    'sleep.clipFail': 'Could not play the clip. Try again.',
    'sleep.recHint': 'The monitor records 12 seconds when there is a sound, so you can hear what it was in the morning.',
    'sleep.keptFor': 'Recordings are kept for 14 days.',
    'sleep.play': 'Play', 'sleep.stop': 'Stop', 'sleep.retry': 'Try again',
    'sleep.days': 'Sun Mon Tue Wed Thu Fri Sat',
    'tab.cam': 'Camera', 'tab.map': 'Map', 'map.title': 'Map', 'map.now': 'now', 'map.minAgo': '{n} min ago', 'map.hAgo': '{n} h ago', 'map.nobody': 'Nobody is sharing their location yet.', 'map.share': 'Share my location', 'map.sharing': 'You are sharing your location with the family', 'map.notSharing': 'You are not sharing your location', 'map.needApproval': 'An adult in the family must approve location sharing for you.', 'map.bgInfo': 'Choose "Always" when asked, so the map updates when the app is closed. Only your family can see it.', 'map.approve': 'Children allowed to share location', 'map.approved': 'Approved', 'map.notApproved': 'Not approved', 'map.kidInfo': 'The child must also turn on sharing on their own device. You can withdraw approval at any time – the location is then deleted.', 'map.denied': 'The app is not allowed to use location. Turn it on in Settings → Familie Hjem → Location.', 'home.seeCal': 'Open calendar →',
    'tab.home': 'Home', 'tab.chat': 'Chat', 'tab.lists': 'Lists', 'tab.cal': 'Calendar', 'tab.stars': 'Stars',
    'home.morning': 'Good morning', 'home.day': 'Hi', 'home.evening': 'Good evening',
    'home.call': 'Call someone', 'home.today': 'Today and tomorrow', 'home.nothing': 'Nothing in the calendar.',
    'home.facetime': 'FaceTime', 'home.noFt': 'Add FaceTime under ⚙︎', 'home.invite': 'Invite your family',
    'home.inviteTxt': 'Join the family! iPhone: get the app and enter the code. Old iPad, Android or PC: open the link.',
    'chat.placeholder': 'Write a message', 'chat.empty': 'No messages yet. Say hi! 👋', 'chat.photo': 'Photo',
    'lists.shop': 'Shopping', 'lists.todo': 'Chores', 'lists.add': 'Add …', 'lists.empty': 'Empty list',
    'lists.who': 'Who?', 'lists.clear': 'Remove done',
    'cal.title': 'What\'s happening?', 'cal.save': 'Save', 'cal.today': 'Today', 'cal.tomorrow': 'Tomorrow', 'cal.time': 'Time (optional), e.g. 15:30',
    'cal.who': 'Who?', 'cal.empty': 'Nothing coming up', 'cal.q1': 'Kindergarten pickup', 'cal.q2': 'Practice', 'cal.q3': 'Call grandparents', 'cal.q4': 'Birthday',
    'stars.of': 'of', 'stars.left': 'to go', 'stars.done': 'Prize reached! 🎉', 'stars.good': 'Well done!', 'stars.prize': 'Prize',
    'stars.goal': 'How many stars are needed?', 'stars.reset': 'Prize given – start from 0', 'stars.noKids': 'Add the kids under ⚙︎', 'stars.log': 'Latest stars',
    'set.title': 'Settings', 'set.me': 'Me', 'set.name': 'Name', 'set.lang': 'Language', 'set.ft': 'FaceTime (phone or Apple ID)',
    'set.family': 'Family', 'set.famName': 'Family name', 'set.code': 'Invite code', 'set.share': 'Share invite', 'set.newCode': 'New code',
    'set.add': '+ Add person', 'set.addKid': '+ Add child', 'set.save': 'Save', 'set.delete': 'Delete', 'set.cancel': 'Cancel', 'set.close': 'Close',
    'set.push': 'Notifications', 'set.pushOn': 'Notifications are on ✅', 'set.pushOff': 'Notifications are off – turn them on in Settings',
    'set.deleteMe': 'Delete my account', 'set.deleteQ': 'Delete your account? You will leave the family on this device.', 'set.avatar': 'Picture', 'set.role': 'Role',
    'role.adult': 'Adult', 'role.kid': 'Child', 'role.grand': 'Grandparent', 'role.home': 'Home iPad',
    'ob.welcome': 'Family', 'ob.sub': 'Calls, chat, lists, calendar and stars for the kids – for the whole family, on new and old devices.',
    'ob.create': 'Create a new family', 'ob.join': 'I have an invite code', 'ob.famName': 'Family name', 'ob.myName': 'Your name',
    'ob.others': 'Who else is in the family?', 'ob.addKid': '+ Child', 'ob.addGrand': '+ Grandparent', 'ob.addAdult': '+ Adult', 'ob.go': 'Create family',
    'ob.code': 'Invite code', 'ob.find': 'Find family', 'ob.whoAreYou': 'Who are you?', 'ob.newPerson': 'I\'m new in the family', 'ob.joinBtn': 'Join',
    'ob.back': 'Back', 'ob.badCode': 'No family found with that code', 'ob.notConfigured': 'The app is not connected to the server yet.',
    'lamp.title': 'The Lamp', 'lamp.tab': '💡 The Lamp', 'lamp.sub': 'Turn the iPad at home into a lamp. Everyone can change it.',
    'lamp.on': 'Turn the lamp on', 'lamp.off': 'Turn the lamp off', 'lamp.mode': 'How should it glow?', 'lamp.color': 'Colour',
    'lamp.calm': '🌙 Calm', 'lamp.rainbow': '🌈 Rainbow', 'lamp.night': '🛏 Night light', 'lamp.party': '🎉 Party', 'lamp.stars': '✨ Starry sky',
    'lamp.note': 'Write a greeting (optional)', 'lamp.send': 'Send greeting', 'lamp.from': 'from',
    'lamp.hint': 'The lamp glows on the home iPad. Tap its screen to turn it off.', 'lamp.noHome': 'No home iPad yet.',
    'tv.title': 'What are we watching tonight?', 'tv.tab': '🍿 Tonight', 'tv.add': 'Suggest a film or series', 'tv.where': 'Where? Netflix, cinema …', 'tv.save': 'Suggest',
    'tv.empty': 'No suggestions yet. What would you like to watch?', 'tv.vote': 'Vote', 'tv.voted': 'Your vote', 'tv.votes': '{n} votes', 'tv.vote1': '1 vote', 'tv.noVotes': 'No votes yet',
    'tv.by': 'from', 'tv.winner': 'We are watching:', 'tv.tie': "It's a tie! Vote again, or let an adult decide.", 'tv.waiting': 'Still waiting for {who}', 'tv.allVoted': 'Everyone voted 🎉',
    'tv.tonight': 'Tonight', 'tv.tomorrowN': 'Tomorrow', 'tv.clear': 'Start a new vote',
    'err.generic': 'Something went wrong. Please try again.', 'err.offline': 'No connection – retrying …',
  },
};

export const LANGS = [['no', 'Norsk'], ['mk', 'Македонски'], ['en', 'English']];

export function deviceLang() {
  const code = (getLocales()[0] && getLocales()[0].languageCode) || 'en';
  if (code === 'nb' || code === 'nn' || code === 'no') return 'no';
  if (code === 'mk') return 'mk';
  return 'en';
}

export function makeT(lang) {
  const d = D[lang] || D.en;
  return (key, vars) => {
    let s = d[key] || D.no[key] || key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  };
}

const DAYS = { no: ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag'], mk: ['недела', 'понеделник', 'вторник', 'среда', 'четврток', 'петок', 'сабота'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
const MONTHS = { no: ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'], mk: ['јануари', 'февруари', 'март', 'април', 'мај', 'јуни', 'јули', 'август', 'септември', 'октомври', 'ноември', 'декември'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
export function dateLong(d, lang) {
  const l = DAYS[lang] ? lang : 'en';
  const s = lang === 'en' ? DAYS.en[d.getDay()] + ' ' + MONTHS.en[d.getMonth()] + ' ' + d.getDate() : DAYS[l][d.getDay()] + ' ' + d.getDate() + '. ' + MONTHS[l][d.getMonth()];
  return s.charAt(0).toUpperCase() + s.slice(1);
}
export function dayName(d, lang) { const l = DAYS[lang] ? lang : 'en'; const s = DAYS[l][d.getDay()]; return s.charAt(0).toUpperCase() + s.slice(1); }
