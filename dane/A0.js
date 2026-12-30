/* ============================================================
   KURS A0 — dla całkowitych początkujących
============================================================ */

window.LESSON_DATA = window.LESSON_DATA || {};

window.LESSON_DATA["A0-1"] = {
  tytul: "Alfabet i wymowa",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Alfabet angielski</h3>
    <p>Alfabet angielski ma <b>26 liter</b>. Posłuchaj, jak wymawiamy każdą z nich:</p>
    <table>
      <tr><th>Litera</th><th>Wymowa (po polsku)</th><th>Przykład</th></tr>
      <tr><td class="en">A a</td><td>ej</td><td class="en">apple 🍎</td></tr>
      <tr><td class="en">B b</td><td>bi</td><td class="en">banana 🍌</td></tr>
      <tr><td class="en">C c</td><td>si</td><td class="en">cat 🐱</td></tr>
      <tr><td class="en">D d</td><td>di</td><td class="en">dog 🐶</td></tr>
      <tr><td class="en">E e</td><td>i</td><td class="en">egg 🥚</td></tr>
      <tr><td class="en">F f</td><td>ef</td><td class="en">fish 🐟</td></tr>
      <tr><td class="en">G g</td><td>dżi</td><td class="en">girl 👧</td></tr>
      <tr><td class="en">H h</td><td>ejcz</td><td class="en">house 🏠</td></tr>
      <tr><td class="en">I i</td><td>aj</td><td class="en">ice 🧊</td></tr>
      <tr><td class="en">J j</td><td>dżej</td><td class="en">jump 🤸</td></tr>
      <tr><td class="en">K k</td><td>kej</td><td class="en">key 🔑</td></tr>
      <tr><td class="en">L l</td><td>el</td><td class="en">lion 🦁</td></tr>
      <tr><td class="en">M m</td><td>em</td><td class="en">milk 🥛</td></tr>
      <tr><td class="en">N n</td><td>en</td><td class="en">nose 👃</td></tr>
      <tr><td class="en">O o</td><td>oł</td><td class="en">orange 🍊</td></tr>
      <tr><td class="en">P p</td><td>pi</td><td class="en">pig 🐷</td></tr>
      <tr><td class="en">Q q</td><td>kju</td><td class="en">queen 👑</td></tr>
      <tr><td class="en">R r</td><td>ar</td><td class="en">rabbit 🐰</td></tr>
      <tr><td class="en">S s</td><td>es</td><td class="en">sun ☀️</td></tr>
      <tr><td class="en">T t</td><td>ti</td><td class="en">tree 🌳</td></tr>
      <tr><td class="en">U u</td><td>ju</td><td class="en">umbrella ☂️</td></tr>
      <tr><td class="en">V v</td><td>wi</td><td class="en">van 🚐</td></tr>
      <tr><td class="en">W w</td><td>dabl-ju</td><td class="en">water 💧</td></tr>
      <tr><td class="en">X x</td><td>eks</td><td class="en">box 📦</td></tr>
      <tr><td class="en">Y y</td><td>łaj</td><td class="en">yellow 💛</td></tr>
      <tr><td class="en">Z z</td><td>zed / zi</td><td class="en">zebra 🦓</td></tr>
    </table>

    <h3>Samogłoski i spółgłoski</h3>
    <p><b>Samogłoski</b> (5): <span class="en">a, e, i, o, u</span>.</p>
    <p><b>Spółgłoski</b> (21): cała reszta.</p>

    <h3>Jak przeliterować swoje imię?</h3>
    <p>Po angielsku pytamy: <span class="en">How do you spell your name?</span></p>
    <p>Odpowiadamy literując: <span class="en">A-N-N-A</span> — Anna.</p>

    <h3>Wielkie i małe litery</h3>
    <ul>
      <li>Imiona zawsze z <b>wielkiej litery</b>: <span class="en">Anna, Tom, London</span></li>
      <li>Pierwsze słowo zdania z <b>wielkiej litery</b>.</li>
      <li>Zaimki <span class="en">I</span> (ja) zawsze z <b>wielkiej litery</b>.</li>
      <li>Reszta — z małej.</li>
    </ul>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>26 liter</b> — 5 samogłosek, 21 spółgłosek.<br>
      • Zawsze pisz <b>I</b> (ja) wielką literą.<br>
      • Imiona i nazwy miast — wielką literą.
    </div>
  `,
  karta: [
    { type: "header", text: "A. Wybierz poprawną wymowę" },
    { type: "gap", text: '<span class="en">Litera "A" wymawia się:</span>', answers: ["ej"] },
    { type: "gap", text: '<span class="en">Litera "E" wymawia się:</span>', answers: ["i"] },
    { type: "gap", text: '<span class="en">Litera "I" wymawia się:</span>', answers: ["aj"] },
    { type: "gap", text: '<span class="en">Litera "U" wymawia się:</span>', answers: ["ju"] },
    { type: "gap", text: '<span class="en">Litera "Y" wymawia się:</span>', answers: ["łaj", "waj"] },
    { type: "header", text: "B. Ile liter ma alfabet?" },
    { type: "gap", text: '<span class="en">Alfabet angielski ma ____ liter.</span>', answers: ["26", "dwadzieścia sześć"] },
    { type: "gap", text: '<span class="en">Ile samogłosek ma alfabet angielski?</span>', answers: ["5", "pięć"] },
    { type: "header", text: "C. Przeliteruj" },
    { type: "gap", text: '<span class="en">Jak przeliterujesz "cat"?</span>', answers: ["c-a-t", "c a t", "cat"] },
    { type: "gap", text: '<span class="en">Jak przeliterujesz "dog"?</span>', answers: ["d-o-g", "d o g", "dog"] },
    { type: "gap", text: '<span class="en">Jak przeliterujesz "Ann"?</span>', answers: ["a-n-n", "a n n", "ann"] },
    { type: "header", text: "D. Wielka czy mała litera?" },
    { type: "gap", text: '<span class="en">W zdaniu "i am a student" - które słowo powinno być wielką literą?</span>', answers: ["i", "ja"] },
    { type: "gap", text: '<span class="en">Napisz poprawne zdanie: "i am tom"</span>', answers: ["i am tom", "i am tom.", "i'm tom", "i'm tom."], wide: true },
    { type: "gap", text: '<span class="en">Napisz poprawne zdanie: "anna is my friend"</span>', answers: ["anna is my friend", "anna is my friend."], wide: true },
    { type: "header", text: "E. Odpowiedz" },
    { type: "gap", text: '<span class="en">Jakie słowo po angielsku oznacza "ja"?</span>', answers: ["i"] },
    { type: "gap", text: '<span class="en">Czy zaimki "you", "he", "she" piszemy wielką literą w środku zdania? (tak / nie)</span>', answers: ["nie"] }
  ],
  test: [
    { q: "Ile liter ma alfabet angielski?", opcje: ["24", "25", "26", "27"], poprawna: 2, typ: "w", wyjasnienie: "Alfabet angielski ma 26 liter: od A do Z. To te same litery co w polskim alfabecie, ale bez polskich znaków (ą, ć, ę, ł, ń, ó, ś, ź, ż) i z dodatkowymi q, v, x. Przykład: The English alphabet starts with A and ends with Z. = Alfabet angielski zaczyna się na A i kończy na Z." },
    { q: "Która litera wymawia się jak ej?", opcje: ["E", "A", "I", "U"], poprawna: 1, typ: "w", wyjasnienie: "Litera A wymawia się po angielsku „ej” — jak w słowie „apple”. Litera E to „i” (egg), I to „aj” (ice), U to „ju” (umbrella). Przykład: In the word „cat”, the letter C is pronounced „si”. = W słowie „cat” litera C wymawia się „si”." },
    { q: "Która litera wymawia się jak i?", opcje: ["A", "I", "E", "Y"], poprawna: 2, typ: "w", wyjasnienie: "Litera E wymawia się po angielsku „i” — jak w słowie „egg”. Uwaga: to nie to samo co polskie „e”. Przykład: The letter E is in the word „ten”. = Litera E jest w słowie „ten”." },
    { q: "Ile samogłosek ma alfabet angielski?", opcje: ["3", "4", "5", "6"], poprawna: 2, typ: "w", wyjasnienie: "Alfabet angielski ma 5 samogłosek: a, e, i, o, u. Wszystkie pozostałe litery (21) to spółgłoski. Przykład: A, E, I, O, U are vowels. = A, E, I, O, U to samogłoski." },
    { q: "Jak przeliterujesz dog?", opcje: ["d-o-g", "d-o-j", "d-a-g", "d-u-g"], poprawna: 0, typ: "p", wyjasnienie: "Słowo „dog” (pies) literujemy d-o-g. Każdą literę wymawiamy po angielsku: d = di, o = oł, g = dżi. Przykład: „Cat” is spelled c-a-t. = „Cat” literuje się c-a-t." },
    { q: "Które zdanie jest poprawne?", opcje: ["i am tom", "I am Tom", "i am Tom", "I Am Tom"], poprawna: 1, typ: "r", wyjasnienie: "Po angielsku zaimek „I” (ja) piszemy ZAWSZE wielką literą, a imiona też wielką literą. Reszta zdania małą. Przykład: She is Anna. = Ona jest Anna. (nie: she is anna)." }
  ]
};

window.LESSON_DATA["A0-2"] = {
  tytul: "Liczby 0-20",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Liczby od 0 do 20</h3>
    <table>
      <tr><th>Liczba</th><th>Angielski</th><th>Wymowa (po polsku)</th></tr>
      <tr><td>0</td><td class="en">zero</td><td>zyroł</td></tr>
      <tr><td>1</td><td class="en">one</td><td>łan</td></tr>
      <tr><td>2</td><td class="en">two</td><td>tu</td></tr>
      <tr><td>3</td><td class="en">three</td><td>fri</td></tr>
      <tr><td>4</td><td class="en">four</td><td>for</td></tr>
      <tr><td>5</td><td class="en">five</td><td>fajw</td></tr>
      <tr><td>6</td><td class="en">six</td><td>syks</td></tr>
      <tr><td>7</td><td class="en">seven</td><td>sewen</td></tr>
      <tr><td>8</td><td class="en">eight</td><td>ejt</td></tr>
      <tr><td>9</td><td class="en">nine</td><td>najn</td></tr>
      <tr><td>10</td><td class="en">ten</td><td>ten</td></tr>
      <tr><td>11</td><td class="en">eleven</td><td>ilewen</td></tr>
      <tr><td>12</td><td class="en">twelve</td><td>tłelw</td></tr>
      <tr><td>13</td><td class="en">thirteen</td><td>frtin</td></tr>
      <tr><td>14</td><td class="en">fourteen</td><td>fortin</td></tr>
      <tr><td>15</td><td class="en">fifteen</td><td>fiftin</td></tr>
      <tr><td>16</td><td class="en">sixteen</td><td>sykstin</td></tr>
      <tr><td>17</td><td class="en">seventeen</td><td>sewentyn</td></tr>
      <tr><td>18</td><td class="en">eighteen</td><td>ejtin</td></tr>
      <tr><td>19</td><td class="en">nineteen</td><td>najntin</td></tr>
      <tr><td>20</td><td class="en">twenty</td><td>tłenty</td></tr>
    </table>

    <h3>Jak zapytać o wiek?</h3>
    <p><span class="en">How old are you?</span> - Ile masz lat?</p>
    <p>Odpowiedź: <span class="en">I am ten.</span> (Mam 10 lat.)</p>

    <h3>Jak zapytać o numer telefonu?</h3>
    <p><span class="en">What is your phone number?</span></p>
    <p>Uwaga: <b>0</b> w numerze telefonu mówimy "oh" (oł), nie "zero".</p>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>13-19</b> kończą się na <b>-teen</b> (thirteen, fourteen...)<br>
      • <b>20, 30, 40...</b> kończą się na <b>-ty</b> (twenty, thirty...)<br>
      • <b>0</b> w numerze telefonu = <b>oh</b> (oł)
    </div>
  `,
  karta: [
    { type: "header", text: "A. Napisz liczby słowami" },
    { type: "gap", text: '<span class="en">5 = ________</span>', answers: ["five"] },
    { type: "gap", text: '<span class="en">8 = ________</span>', answers: ["eight"] },
    { type: "gap", text: '<span class="en">12 = ________</span>', answers: ["twelve"] },
    { type: "gap", text: '<span class="en">15 = ________</span>', answers: ["fifteen"] },
    { type: "gap", text: '<span class="en">20 = ________</span>', answers: ["twenty"] },
    { type: "header", text: "B. Ile to jest?" },
    { type: "gap", text: '<span class="en">three + four = ________</span>', answers: ["seven", "7"] },
    { type: "gap", text: '<span class="en">ten - five = ________</span>', answers: ["five", "5"] },
    { type: "gap", text: '<span class="en">six + two = ________</span>', answers: ["eight", "8"] },
    { type: "header", text: "C. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Mam 12 lat.</span>', answers: ["i am twelve", "i'm twelve", "i am twelve.", "i'm twelve."], wide: true },
    { type: "gap", text: '<span class="pl">Ile masz lat?</span>', answers: ["how old are you", "how old are you?"], wide: true },
    { type: "header", text: "D. Napisz słownie" },
    { type: "gap", text: '<span class="en">3 = ________</span>', answers: ["three"] },
    { type: "gap", text: '<span class="en">0 = ________</span>', answers: ["zero", "oh"] },
    { type: "gap", text: '<span class="en">Jak wymawiamy 0 w numerze telefonu?</span>', answers: ["oh", "oł"] }
  ],
  test: [
    { q: "Co znaczy seven?", opcje: ["6", "7", "8", "9"], poprawna: 1, typ: "w", wyjasnienie: "Seven = 7 (siedem). Liczby 6–9 to: six, seven, eight, nine. Przykład: There are seven days in a week. = Jest siedem dni w tygodniu." },
    { q: "Jak napisać 12?", opcje: ["twelve", "twenteen", "twenty", "two"], poprawna: 0, typ: "w", wyjasnienie: "12 = twelve. Uwaga: to nieregularna forma — nie „twoteen” ani „twenteen”. 20 to twenty, a 2 to two. Przykład: A year has twelve months. = Rok ma dwanaście miesięcy." },
    { q: "Co znaczy How old are you?", opcje: ["Jak masz na imię?", "Ile masz lat?", "Skąd jesteś?", "Gdzie mieszkasz?"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku pytasz „Ile masz lat?”. Po angielsku dosłownie „Jak jesteś stary?” — How old are you? Odpowiadasz: I am twelve. = Mam dwanaście lat. Przykład: My brother is fifteen years old. = Mój brat ma piętnaście lat." },
    { q: "Które słowo to 20?", opcje: ["twelve", "twenty", "teen", "ten"], poprawna: 1, typ: "w", wyjasnienie: "20 = twenty. Liczby 13–19 kończą się na -teen (thirteen, fourteen…), a 20, 30, 40… na -ty (twenty, thirty…). Przykład: There are twenty students in my class. = W mojej klasie jest dwudziestu uczniów." },
    { q: "Jak wymawiamy 0 w numerze telefonu?", opcje: ["zero", "oh", "null", "none"], poprawna: 1, typ: "p", wyjasnienie: "W numerze telefonu po angielsku mówimy „oh” (oł), a nie „zero”. To skrót od litery O. Przykład: My number is five-oh-seven, two-one-six. = Mój numer to 507 216." },
    { q: "Co znaczy fifteen?", opcje: ["5", "15", "50", "55"], poprawna: 1, typ: "w", wyjasnienie: "Fifteen = 15 (piętnaście). Uwaga: 5 to five, a 15 to fifteen — nie „fiveteen”. 50 to fifty. Przykład: I have fifteen minutes to finish. = Mam piętnaście minut, żeby skończyć." }
  ]
};

window.LESSON_DATA["A0-3"] = {
  tytul: "Powitania i pożegnania",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Powitania</h3>
    <table>
      <tr><th>Angielski</th><th>Kiedy</th><th>Polski</th></tr>
      <tr><td class="en">Hello 👋</td><td>zawsze</td><td>Cześć / Witaj</td></tr>
      <tr><td class="en">Hi 👋</td><td>potocznie</td><td>Cześć</td></tr>
      <tr><td class="en">Good morning 🌅</td><td>do 12:00</td><td>Dzień dobry (rano)</td></tr>
      <tr><td class="en">Good afternoon ☀️</td><td>12:00-18:00</td><td>Dzień dobry (po południu)</td></tr>
      <tr><td class="en">Good evening 🌆</td><td>po 18:00</td><td>Dobry wieczór</td></tr>
    </table>

    <h3>Pożegnania</h3>
    <table>
      <tr><td class="en">Goodbye 👋</td><td>Do widzenia</td></tr>
      <tr><td class="en">Bye 👋</td><td>Pa / Cześć (na pożegnanie)</td></tr>
      <tr><td class="en">See you later</td><td>Do zobaczenia później</td></tr>
      <tr><td class="en">See you tomorrow</td><td>Do zobaczenia jutro</td></tr>
      <tr><td class="en">Good night 🌙</td><td>Dobranoc</td></tr>
    </table>

    <h3>Jak zapytać, jak się ktoś ma?</h3>
    <p><span class="en">How are you?</span> - Jak się masz?</p>
    <p><span class="en">How are you today?</span> - Jak się dzisiaj masz?</p>

    <h3>Jak odpowiedzieć?</h3>
    <table>
      <tr><td class="en">I'm fine, thank you.</td><td>Mam się dobrze, dziękuję. 🙂</td></tr>
      <tr><td class="en">I'm OK.</td><td>Jest OK.</td></tr>
      <tr><td class="en">Not bad.</td><td>Nieźle.</td></tr>
      <tr><td class="en">Very well, thank you.</td><td>Bardzo dobrze, dziękuję.</td></tr>
    </table>

    <h3>Uprzejme słowa</h3>
    <table>
      <tr><td class="en">Please</td><td>Proszę</td></tr>
      <tr><td class="en">Thank you / Thanks</td><td>Dziękuję</td></tr>
      <tr><td class="en">You're welcome</td><td>Nie ma za co</td></tr>
      <tr><td class="en">Sorry</td><td>Przepraszam</td></tr>
      <tr><td class="en">Excuse me</td><td>Przepraszam (uwaga)</td></tr>
    </table>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>Good morning</b> = rano (do 12:00)<br>
      • <b>Good afternoon</b> = po południu<br>
      • <b>Good evening</b> = wieczorem<br>
      • <b>Good night</b> = dobranoc
    </div>
  `,
  karta: [
    { type: "header", text: "A. Jak powiesz po angielsku?" },
    { type: "gap", text: '<span class="pl">Cześć (potocznie):</span>', answers: ["hi"] },
    { type: "gap", text: '<span class="pl">Dzień dobry (rano):</span>', answers: ["good morning"] },
    { type: "gap", text: '<span class="pl">Dobry wieczór:</span>', answers: ["good evening"] },
    { type: "gap", text: '<span class="pl">Do widzenia:</span>', answers: ["goodbye", "bye"] },
    { type: "gap", text: '<span class="pl">Do zobaczenia później:</span>', answers: ["see you later"] },
    { type: "header", text: "B. Uzupełnij dialog" },
    { type: "gap", text: '<span class="en">- Hello! How are ________?<br>- I am fine, thank you.</span>', answers: ["you"] },
    { type: "gap", text: '<span class="en">- Good ________, Anna! (rano)<br>- Good morning!</span>', answers: ["morning"] },
    { type: "gap", text: '<span class="en">- Thank you very much!<br>- You are ________.</span>', answers: ["welcome"] },
    { type: "gap", text: '<span class="en">- ________ night! (przed snem)<br>- Good night!</span>', answers: ["good"] },
    { type: "header", text: "C. Uprzejme słowa" },
    { type: "gap", text: '<span class="pl">Proszę:</span>', answers: ["please"] },
    { type: "gap", text: '<span class="pl">Dziękuję:</span>', answers: ["thank you", "thanks"] },
    { type: "gap", text: '<span class="pl">Przepraszam:</span>', answers: ["sorry"] },
    { type: "gap", text: '<span class="pl">Nie ma za co:</span>', answers: ["you're welcome", "you are welcome"] },
    { type: "header", text: "D. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Dzień dobry, jak się masz?</span>', answers: ["good morning how are you", "good morning, how are you", "good morning how are you?", "good morning, how are you?"], wide: true },
    { type: "gap", text: '<span class="pl">Mam się dobrze, dziękuję.</span>', answers: ["i am fine thank you", "i'm fine thank you", "i am fine, thank you", "i'm fine, thank you"], wide: true },
    { type: "gap", text: '<span class="pl">Do zobaczenia jutro!</span>', answers: ["see you tomorrow", "see you tomorrow!"], wide: true }
  ],
  test: [
    { q: "Co znaczy Good morning?", opcje: ["Dobry wieczór", "Dzień dobry (rano)", "Dobranoc", "Cześć"], poprawna: 1, typ: "w", wyjasnienie: "Po polsku mówisz „Dzień dobry” rano. Po angielsku to Good morning — używane do godziny 12:00. Po południu mówisz Good afternoon, wieczorem Good evening. Przykład: Good morning, Mr Brown! = Dzień dobry, panie Brown!" },
    { q: "Jak powiesz Dobranoc?", opcje: ["Good evening", "Good morning", "Good night", "Bye"], poprawna: 2, typ: "p", wyjasnienie: "Po polsku mówisz „Dobranoc” przed snem. Po angielsku to Good night — NIE „Good evening” (to „dobry wieczór”). Przykład: It's late – good night! = Jest późno – dobranoc!" },
    { q: "Co znaczy How are you?", opcje: ["Kim jesteś?", "Ile masz lat?", "Jak się masz?", "Skąd jesteś?"], poprawna: 2, typ: "w", wyjasnienie: "Po polsku pytasz „Jak się masz?”. Po angielsku How are you? — dosłownie „Jak jesteś?”. Odpowiadasz: I am fine, thank you. = Mam się dobrze, dziękuję. Przykład: Hi Anna, how are you today? = Cześć Anno, jak się dzisiaj masz?" },
    { q: "Jak odpowiedzieć na Thank you?", opcje: ["Sorry", "Please", "You're welcome", "Good night"], poprawna: 2, typ: "p", wyjasnienie: "Po polsku mówisz „Nie ma za co”. Po angielsku You're welcome (dosłownie: „Jesteś mile widziany”). Inne wersje: That's OK, No problem. Przykład: — Thanks for the coffee! — You're welcome! = — Dzięki za kawę! — Nie ma za co!" },
    { q: "Co znaczy See you later?", opcje: ["Do zobaczenia później", "Do widzenia", "Dobranoc", "Dzień dobry"], poprawna: 0, typ: "w", wyjasnienie: "Po polsku mówisz „Do zobaczenia później”. Po angielsku See you later — dosłownie „Widzę cię później”. Używane na pożegnanie, gdy spodziewasz się spotkać tę osobę ponownie. Przykład: I'm late – see you later, Anna! = Spóźnię się – do zobaczenia później, Anno!" },
    { q: "Które powitanie używamy po 18:00?", opcje: ["Good morning", "Good afternoon", "Good evening", "Good night"], poprawna: 2, typ: "p", wyjasnienie: "Po polsku mówisz „Dobry wieczór” wieczorem. Po angielsku Good evening — używane po godzinie 18:00. Good night to pożegnanie przed snem, a Good afternoon to „dzień dobry” po południu. Przykład: Good evening, Mrs Green! = Dobry wieczór, pani Green!" }
  ]
};

window.LESSON_DATA["A0-4"] = {
  tytul: "Przedstawianie się",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Jak się przedstawić?</h3>
    <table>
      <tr><td class="en">My name is Anna.</td><td>Mam na imię Anna.</td></tr>
      <tr><td class="en">I am Anna.</td><td>Jestem Anna.</td></tr>
      <tr><td class="en">Nice to meet you.</td><td>Miło mi Cię poznać.</td></tr>
    </table>

    <h3>Jak zapytać kogoś o imię?</h3>
    <p><span class="en">What is your name?</span> - Jak masz na imię?</p>

    <h3>Skąd jesteś?</h3>
    <p><span class="en">Where are you from?</span> - Skąd jesteś?</p>
    <p><span class="en">I am from Poland.</span> - Jestem z Polski.</p>

    <h3>Gdzie mieszkasz?</h3>
    <p><span class="en">Where do you live?</span> - Gdzie mieszkasz?</p>
    <p><span class="en">I live in Kraków.</span> - Mieszkam w Krakowie.</p>

    <h3>Ile masz lat?</h3>
    <p><span class="en">How old are you?</span> - Ile masz lat?</p>
    <p><span class="en">I am 12.</span> - Mam 12 lat.</p>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>I am = I'm</b><br>
      • <b>My name is = My name's</b><br>
      • <b>What is = What's</b><br>
      • Nice to meet you - mówimy gdy kogoś POZNAJEMY
    </div>
  `,
  karta: [
    { type: "header", text: "A. Uzupełnij" },
    { type: "gap", text: '<span class="en">- What is your ________?<br>- My name is Anna.</span>', answers: ["name"] },
    { type: "gap", text: '<span class="en">- Where are you ________?<br>- I am from Poland.</span>', answers: ["from"] },
    { type: "gap", text: '<span class="en">- Where do you ________?<br>- I live in Kraków.</span>', answers: ["live"] },
    { type: "gap", text: '<span class="en">- How ________ are you?<br>- I am twelve.</span>', answers: ["old"] },
    { type: "gap", text: '<span class="en">- Nice to ________ you!<br>- Nice to meet you too.</span>', answers: ["meet"] },
    { type: "header", text: "B. Skróty" },
    { type: "gap", text: '<span class="en">I am = ________</span>', answers: ["i'm"] },
    { type: "gap", text: '<span class="en">What is = ________</span>', answers: ["what's"] },
    { type: "gap", text: '<span class="en">My name is = ________</span>', answers: ["my name's"] },
    { type: "gap", text: '<span class="en">You are = ________</span>', answers: ["you're"] },
    { type: "header", text: "C. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Mam na imię Anna.</span>', answers: ["my name is anna", "my name's anna", "i am anna", "i'm anna"], wide: true },
    { type: "gap", text: '<span class="pl">Miło mi Cię poznać.</span>', answers: ["nice to meet you", "nice to meet you."], wide: true },
    { type: "gap", text: '<span class="pl">Skąd jesteś?</span>', answers: ["where are you from", "where are you from?"], wide: true },
    { type: "gap", text: '<span class="pl">Jak masz na imię?</span>', answers: ["what is your name", "what's your name", "what is your name?", "what's your name?"], wide: true }
  ],
  test: [
    { q: "Jak powiesz Mam na imię Anna?", opcje: ["I have Anna", "My name is Anna", "I am name Anna", "Name my Anna"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku mówisz „Mam na imię Anna”. Po angielsku dosłownie „Moje imię to Anna” — My name is Anna. Zamiast „I have Anna” (dosłownie: mam Annę). Przykład: My name is Peter. = Mam na imię Peter." },
    { q: "Co znaczy Where are you from?", opcje: ["Kim jesteś?", "Skąd jesteś?", "Gdzie mieszkasz?", "Jak się masz?"], poprawna: 1, typ: "w", wyjasnienie: "Po polsku pytasz „Skąd jesteś?”. Po angielsku Where are you from? — dosłownie „Skąd ty z?”. Odpowiadasz: I am from Poland. = Jestem z Polski. Przykład: Where is she from? — She is from Spain. = Skąd ona jest? — Ona jest z Hiszpanii." },
    { q: "Jak zapytać o nazwisko?", opcje: ["What is your name?", "What is your surname?", "How old are you?", "Where do you live?"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku pytasz „Jak masz na nazwisko?”. Po angielsku What is your surname? — „surname” to nazwisko. „Name” to imię. Przykład: What is your surname? — It is Nowak. = Jak masz na nazwisko? — Nowak." },
    { q: "Skrót od I am to:", opcje: ["Im", "I'm", "Im'", "I-am"], poprawna: 1, typ: "w", wyjasnienie: "I am = I'm — skrót z apostrofą zamiast litery „a”. Apostrof oznacza, że coś zostało pominięte. Przykład: I'm from Poland. = Jestem z Polski." },
    { q: "Co znaczy Nice to meet you?", opcje: ["Do zobaczenia", "Miło mi Cię poznać", "Jak się masz?", "Skąd jesteś?"], poprawna: 1, typ: "w", wyjasnienie: "Po polsku mówisz „Miło mi Cię poznać”. Po angielsku Nice to meet you — dosłownie „Miło spotkać cię”. Mówisz tak, gdy kogoś POZNAJESZ (pierwszy raz). Przykład: Nice to meet you, Mr Smith! = Miło mi pana poznać, panie Smith!" },
    { q: "Jak zapytać Gdzie mieszkasz?", opcje: ["Where are you from?", "Where do you live?", "How old are you?", "What is your name?"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku pytasz „Gdzie mieszkasz?”. Po angielsku Where do you live? — dosłownie „Gdzie ty mieszkasz?”. „Live” to mieszkać. Przykład: Where do you live? — I live in Gdansk. = Gdzie mieszkasz? — Mieszkam w Gdańsku." }
  ]
};

window.LESSON_DATA["A0-5"] = {
  tytul: "Kolory",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Podstawowe kolory</h3>
    <table>
      <tr><th>Kolor</th><th>Angielski</th><th>Wymowa</th></tr>
      <tr><td>🔴</td><td class="en">red</td><td>red</td></tr>
      <tr><td>🔵</td><td class="en">blue</td><td>blu</td></tr>
      <tr><td>🟢</td><td class="en">green</td><td>grin</td></tr>
      <tr><td>🟡</td><td class="en">yellow</td><td>jeloł</td></tr>
      <tr><td>⚫</td><td class="en">black</td><td>blek</td></tr>
      <tr><td>⚪</td><td class="en">white</td><td>łajt</td></tr>
      <tr><td>🟠</td><td class="en">orange</td><td>oryndż</td></tr>
      <tr><td>🟣</td><td class="en">purple</td><td>pypl</td></tr>
      <tr><td>🩷</td><td class="en">pink</td><td>pink</td></tr>
      <tr><td>🟤</td><td class="en">brown</td><td>brałn</td></tr>
      <tr><td>⬜</td><td class="en">grey / gray</td><td>grej</td></tr>
    </table>

    <h3>Jak zapytać o kolor?</h3>
    <p><span class="en">What colour is it?</span> - Jaki to kolor?</p>
    <p>Odpowiedź: <span class="en">It is red.</span> albo <span class="en">It's red.</span></p>

    <h3>Przykłady</h3>
    <table>
      <tr><td class="en">The apple is red. 🍎</td><td>Jabłko jest czerwone.</td></tr>
      <tr><td class="en">The sun is yellow. ☀️</td><td>Słońce jest żółte.</td></tr>
      <tr><td class="en">The sky is blue. 🌤️</td><td>Niebo jest niebieskie.</td></tr>
      <tr><td class="en">The snow is white. ❄️</td><td>Śnieg jest biały.</td></tr>
    </table>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>colour</b> (brytyjski) = <b>color</b> (amerykański)<br>
      • Przedmiot + <b>is</b> + kolor: <span class="en">The ball is green.</span><br>
      • Pytanie: <span class="en">What colour is it?</span>
    </div>
  `,
  karta: [
    { type: "header", text: "A. Napisz kolor po angielsku" },
    { type: "gap", text: '<span class="pl">czerwony:</span>', answers: ["red"] },
    { type: "gap", text: '<span class="pl">niebieski:</span>', answers: ["blue"] },
    { type: "gap", text: '<span class="pl">zielony:</span>', answers: ["green"] },
    { type: "gap", text: '<span class="pl">żółty:</span>', answers: ["yellow"] },
    { type: "gap", text: '<span class="pl">czarny:</span>', answers: ["black"] },
    { type: "gap", text: '<span class="pl">biały:</span>', answers: ["white"] },
    { type: "gap", text: '<span class="pl">pomarańczowy:</span>', answers: ["orange"] },
    { type: "gap", text: '<span class="pl">różowy:</span>', answers: ["pink"] },
    { type: "gap", text: '<span class="pl">brązowy:</span>', answers: ["brown"] },
    { type: "header", text: "B. Jakiego koloru jest...?" },
    { type: "gap", text: '<span class="en">The apple is ________. 🍎</span>', answers: ["red"] },
    { type: "gap", text: '<span class="en">The sun is ________. ☀️</span>', answers: ["yellow"] },
    { type: "gap", text: '<span class="en">The snow is ________. ❄️</span>', answers: ["white"] },
    { type: "gap", text: '<span class="en">The grass is ________. 🌿</span>', answers: ["green"] },
    { type: "header", text: "C. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Jaki to kolor?</span>', answers: ["what colour is it", "what color is it", "what colour is it?", "what color is it?"], wide: true },
    { type: "gap", text: '<span class="pl">To jest czerwone.</span>', answers: ["it is red", "it's red", "it is red.", "it's red."], wide: true },
    { type: "gap", text: '<span class="pl">Piłka jest zielona.</span>', answers: ["the ball is green", "the ball is green."], wide: true },
    { type: "gap", text: '<span class="pl">Jabłko jest czerwone.</span>', answers: ["the apple is red", "the apple is red."], wide: true }
  ],
  test: [
    { q: "Co znaczy green?", opcje: ["czerwony", "zielony", "niebieski", "żółty"], poprawna: 1, typ: "w", wyjasnienie: "Green = zielony. Czerwony to red, niebieski to blue, a żółty to yellow. Przykład: The leaves are green in spring. = Liście są zielone na wiosnę." },
    { q: "Jak powiesz różowy?", opcje: ["purple", "pink", "red", "orange"], poprawna: 1, typ: "w", wyjasnienie: "Pink = różowy. Uwaga: purple to fioletowy, a orange to pomarańczowy. Przykład: She has a pink bag. = Ona ma różową torbę." },
    { q: "Co znaczy What colour is it?", opcje: ["Jaki to kształt?", "Jaki to kolor?", "Gdzie to jest?", "Co to jest?"], poprawna: 1, typ: "w", wyjasnienie: "Po polsku pytasz „Jaki to kolor?”. Po angielsku What colour is it? — dosłownie „Jaki kolor to jest?”. Odpowiadasz: It's red. = To jest czerwone. Przykład: What colour is your car? — It's black. = Jaki kolor ma twój samochód? — Jest czarny." },
    { q: "Jak powiesz Jabłko jest czerwone?", opcje: ["The apple red is", "Red the apple is", "The apple is red", "Apple is red the"], poprawna: 2, typ: "p", wyjasnienie: "Po angielsku kolejność jest stała: rzecz + is + kolor. Po polsku mówisz „Jabłko jest czerwone” — tak samo. The apple is red. Przykład: The banana is yellow. = Banan jest żółty." },
    { q: "Co znaczy black?", opcje: ["biały", "czarny", "brązowy", "zielony"], poprawna: 1, typ: "w", wyjasnienie: "Black = czarny. Biały to white, brązowy to brown, zielony to green. Przykład: My shoes are black. = Moje buty są czarne." },
    { q: "Jak zapytać o kolor po angielsku?", opcje: ["What colour is it?", "What colour are you?", "How is colour?", "Colour what is?"], poprawna: 0, typ: "p", wyjasnienie: "Po polsku pytasz „Jaki to kolor?”. Po angielsku What colour is it? — dosłownie „Jaki kolor to jest?”. Pytanie tworzy się przez „What colour” + „is it”. Przykład: What colour is your house? — It's white. = Jaki kolor ma twój dom? — Jest biały." }
  ]
};

window.LESSON_DATA["A0-6"] = {
  tytul: "Rodzina",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Członkowie rodziny</h3>
    <table>
      <tr><th>Angielski</th><th>Polski</th></tr>
      <tr><td class="en">mother / mum 👩</td><td>mama, matka</td></tr>
      <tr><td class="en">father / dad 👨</td><td>tata, ojciec</td></tr>
      <tr><td class="en">parents 👫</td><td>rodzice</td></tr>
      <tr><td class="en">sister 👧</td><td>siostra</td></tr>
      <tr><td class="en">brother 👦</td><td>brat</td></tr>
      <tr><td class="en">grandmother / grandma 👵</td><td>babcia</td></tr>
      <tr><td class="en">grandfather / grandpa 👴</td><td>dziadek</td></tr>
      <tr><td class="en">aunt 👩</td><td>ciocia</td></tr>
      <tr><td class="en">uncle 👨</td><td>wujek</td></tr>
      <tr><td class="en">cousin 🧑</td><td>kuzyn / kuzynka</td></tr>
      <tr><td class="en">family 👨‍👩‍👧</td><td>rodzina</td></tr>
    </table>

    <h3>Zaimki dzierżawcze</h3>
    <table>
      <tr><td class="en">my</td><td>mój / moja / moje</td></tr>
      <tr><td class="en">your</td><td>twój / twoja / twoje</td></tr>
      <tr><td class="en">his</td><td>jego</td></tr>
      <tr><td class="en">her</td><td>jej</td></tr>
      <tr><td class="en">our</td><td>nasz / nasza</td></tr>
      <tr><td class="en">their</td><td>ich</td></tr>
    </table>

    <h3>Przykłady</h3>
    <table>
      <tr><td class="en">This is my mother. 👩</td><td>To jest moja mama.</td></tr>
      <tr><td class="en">I have one brother. 👦</td><td>Mam jednego brata.</td></tr>
      <tr><td class="en">My family is big. 👨‍👩‍👧‍👦</td><td>Moja rodzina jest duża.</td></tr>
    </table>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>my</b> = mój / moja / moje<br>
      • <b>brother</b> = brat, <b>sister</b> = siostra<br>
      • <b>I have a brother</b> = Mam brata (z "a" przed "brother")
    </div>
  `,
  karta: [
    { type: "header", text: "A. Napisz po angielsku" },
    { type: "gap", text: '<span class="pl">mama:</span>', answers: ["mother", "mum", "mom"] },
    { type: "gap", text: '<span class="pl">tata:</span>', answers: ["father", "dad"] },
    { type: "gap", text: '<span class="pl">siostra:</span>', answers: ["sister"] },
    { type: "gap", text: '<span class="pl">brat:</span>', answers: ["brother"] },
    { type: "gap", text: '<span class="pl">babcia:</span>', answers: ["grandmother", "grandma"] },
    { type: "gap", text: '<span class="pl">dziadek:</span>', answers: ["grandfather", "grandpa"] },
    { type: "gap", text: '<span class="pl">rodzina:</span>', answers: ["family"] },
    { type: "header", text: "B. Zaimki dzierżawcze" },
    { type: "gap", text: '<span class="en">________ mother (moja mama)</span>', answers: ["my"] },
    { type: "gap", text: '<span class="en">________ father (twój tata)</span>', answers: ["your"] },
    { type: "gap", text: '<span class="en">________ brother (jej brat)</span>', answers: ["her"] },
    { type: "gap", text: '<span class="en">________ sister (jego siostra)</span>', answers: ["his"] },
    { type: "gap", text: '<span class="en">________ family (nasza rodzina)</span>', answers: ["our"] },
    { type: "header", text: "C. Przetłumacz" },
    { type: "gap", text: '<span class="pl">To jest moja mama.</span>', answers: ["this is my mother", "this is my mother.", "this is my mum", "this is my mum."], wide: true },
    { type: "gap", text: '<span class="pl">Mam jednego brata.</span>', answers: ["i have one brother", "i have one brother.", "i have a brother", "i have a brother."], wide: true },
    { type: "gap", text: '<span class="pl">Moja rodzina jest duża.</span>', answers: ["my family is big", "my family is big."], wide: true },
    { type: "gap", text: '<span class="pl">Nie mam siostry.</span>', answers: ["i don't have a sister", "i do not have a sister", "i don't have a sister.", "i don't have any sister"], wide: true }
  ],
  test: [
    { q: "Co znaczy brother?", opcje: ["siostra", "brat", "mama", "tata"], poprawna: 1, typ: "w", wyjasnienie: "Brother = brat. Siostra to sister, mama to mother, tata to father. Przykład: My brother is ten. = Mój brat ma dziesięć lat." },
    { q: "Jak powiesz babcia?", opcje: ["grandfather", "mother", "grandmother", "aunt"], poprawna: 2, typ: "w", wyjasnienie: "Grandmother = babcia. Grandfather to dziadek, mother to mama, a aunt to ciocia. Przykład: My grandmother is very kind. = Moja babcia jest bardzo miła." },
    { q: "Co znaczy my family?", opcje: ["twoja rodzina", "moja rodzina", "jego rodzina", "ich rodzina"], poprawna: 1, typ: "w", wyjasnienie: "My = mój/moja/moje, family = rodzina. My family = moja rodzina. Twoja to your, jego to his, ich to their. Przykład: My family lives in Kraków. = Moja rodzina mieszka w Krakowie." },
    { q: "Jak powiesz Mam brata?", opcje: ["I have brother", "I have a brother", "I am a brother", "I a brother have"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku mówisz „Mam brata”. Po angielsku I have a brother — z „a” przed rzeczownikiem (jeden brat). Nie mówisz „I have brother”. Przykład: She has a brother. = Ona ma brata." },
    { q: "Co znaczy sister?", opcje: ["brat", "siostra", "ciocia", "kuzynka"], poprawna: 1, typ: "w", wyjasnienie: "Sister = siostra. Brat to brother, ciocia to aunt, kuzynka to cousin. Przykład: My sister is a student. = Moja siostra jest studentką." },
    { q: "Który zaimek znaczy jej?", opcje: ["his", "her", "our", "their"], poprawna: 1, typ: "w", wyjasnienie: "Her = jej. His = jego, our = nasz, their = ich. Przykład: Her brother is ten. = Jej brat ma dziesięć lat." }
  ]
};

window.LESSON_DATA["A0-7"] = {
  tytul: "Ciało",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Części ciała</h3>
    <table>
      <tr><th>Angielski</th><th>Polski</th></tr>
      <tr><td class="en">head</td><td>głowa 👤</td></tr>
      <tr><td class="en">hair</td><td>włosy 💇</td></tr>
      <tr><td class="en">eye / eyes</td><td>oko / oczy 👁️</td></tr>
      <tr><td class="en">ear / ears</td><td>ucho / uszy 👂</td></tr>
      <tr><td class="en">nose</td><td>nos 👃</td></tr>
      <tr><td class="en">mouth</td><td>usta 👄</td></tr>
      <tr><td class="en">tooth / teeth</td><td>ząb / zęby 🦷</td></tr>
      <tr><td class="en">hand / hands</td><td>ręka / ręce ✋</td></tr>
      <tr><td class="en">arm / arms</td><td>ramiona 💪</td></tr>
      <tr><td class="en">leg / legs</td><td>noga / nogi 🦵</td></tr>
      <tr><td class="en">foot / feet</td><td>stopa / stopy 🦶</td></tr>
    </table>

    <h3>Liczba mnoga nieregularna</h3>
    <table>
      <tr><td class="en">one tooth → two teeth</td><td>jeden ząb → dwa zęby</td></tr>
      <tr><td class="en">one foot → two feet</td><td>jedna stopa → dwie stopy</td></tr>
    </table>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>tooth → teeth</b> (ząb → zęby)<br>
      • <b>foot → feet</b> (stopa → stopy)<br>
      • <b>hair</b> — nie ma liczby mnogiej
    </div>
  `,
  karta: [
    { type: "header", text: "A. Napisz po angielsku" },
    { type: "gap", text: '<span class="pl">głowa:</span>', answers: ["head"] },
    { type: "gap", text: '<span class="pl">oko:</span>', answers: ["eye"] },
    { type: "gap", text: '<span class="pl">ucho:</span>', answers: ["ear"] },
    { type: "gap", text: '<span class="pl">nos:</span>', answers: ["nose"] },
    { type: "gap", text: '<span class="pl">usta:</span>', answers: ["mouth"] },
    { type: "gap", text: '<span class="pl">ręka:</span>', answers: ["hand"] },
    { type: "gap", text: '<span class="pl">noga:</span>', answers: ["leg"] },
    { type: "gap", text: '<span class="pl">włosy:</span>', answers: ["hair"] },
    { type: "header", text: "B. Liczba mnoga" },
    { type: "gap", text: '<span class="en">one tooth → two ________</span>', answers: ["teeth"] },
    { type: "gap", text: '<span class="en">one foot → two ________</span>', answers: ["feet"] },
    { type: "gap", text: '<span class="en">one eye → two ________</span>', answers: ["eyes"] },
    { type: "gap", text: '<span class="en">one hand → two ________</span>', answers: ["hands"] },
    { type: "header", text: "C. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Mam dwoje oczu.</span>', answers: ["i have two eyes", "i have two eyes.", "i've got two eyes"], wide: true },
    { type: "gap", text: '<span class="pl">Moje włosy są długie.</span>', answers: ["my hair is long", "my hair is long."], wide: true },
    { type: "gap", text: '<span class="pl">Mam mały nos.</span>', answers: ["i have a small nose", "i have a small nose."], wide: true }
  ],
  test: [
    { q: "Co znaczy head?", opcje: ["ręka", "głowa", "noga", "oko"], poprawna: 1, typ: "w", wyjasnienie: "Head = głowa. Ręka to hand, noga to leg, oko to eye. Przykład: She has a hat on her head. = Ona ma czapkę na głowie." },
    { q: "Jak powiesz oko?", opcje: ["ear", "eye", "nose", "mouth"], poprawna: 1, typ: "w", wyjasnienie: "Eye = oko. Ucho to ear, nos to nose, usta to mouth. Przykład: My sister has big eyes. = Moja siostra ma duże oczy." },
    { q: "Liczba mnoga od tooth to:", opcje: ["tooths", "toothes", "teeth", "tooth"], poprawna: 2, typ: "w", wyjasnienie: "Tooth → teeth. To nieregularna liczba mnoga — nie „tooths”. Przykład: I have two teeth! = Mam dwa zęby! (powiedzenie dziecka)" },
    { q: "Liczba mnoga od foot to:", opcje: ["foots", "feets", "feet", "footes"], poprawna: 2, typ: "w", wyjasnienie: "Foot → feet. To nieregularna liczba mnoga — nie „foots”. Przykład: My feet are very cold. = Moje stopy są bardzo zimne." },
    { q: "Co znaczy hand?", opcje: ["głowa", "ręka", "noga", "stopa"], poprawna: 1, typ: "w", wyjasnienie: "Hand = ręka. Głowa to head, noga to leg, stopa to foot. Przykład: Wash your hands before lunch. = Umyj ręce przed lunchem." },
    { q: "Jak powiesz Mam dwoje oczu?", opcje: ["I have two eyes", "I have two eye", "I has two eyes", "I two eyes have"], poprawna: 0, typ: "p", wyjasnienie: "Po polsku mówisz „Mam dwoje oczu”. Po angielsku I have two eyes — z „I have” (mam) i „two eyes” (dwoje oczu). Przykład: She has two eyes and a small nose. = Ona ma dwoje oczu i mały nos." }
  ]
};

window.LESSON_DATA["A0-8"] = {
  tytul: "Jedzenie i picie",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Podstawowe jedzenie</h3>
    <table>
      <tr><th>Angielski</th><th>Polski</th></tr>
      <tr><td class="en">apple 🍎</td><td>jabłko</td></tr>
      <tr><td class="en">banana 🍌</td><td>banan</td></tr>
      <tr><td class="en">orange 🍊</td><td>pomarańcza</td></tr>
      <tr><td class="en">bread 🍞</td><td>chleb</td></tr>
      <tr><td class="en">cheese 🧀</td><td>ser</td></tr>
      <tr><td class="en">egg 🥚</td><td>jajko</td></tr>
      <tr><td class="en">meat 🍖</td><td>mięso</td></tr>
      <tr><td class="en">fish 🐟</td><td>ryba</td></tr>
      <tr><td class="en">rice 🍚</td><td>ryż</td></tr>
      <tr><td class="en">soup 🍲</td><td>zupa</td></tr>
      <tr><td class="en">salad 🥗</td><td>sałatka</td></tr>
      <tr><td class="en">pizza 🍕</td><td>pizza</td></tr>
      <tr><td class="en">chocolate 🍫</td><td>czekolada</td></tr>
    </table>

    <h3>Picie</h3>
    <table>
      <tr><td class="en">water 💧</td><td>woda</td></tr>
      <tr><td class="en">milk 🥛</td><td>mleko</td></tr>
      <tr><td class="en">tea 🍵</td><td>herbata</td></tr>
      <tr><td class="en">coffee ☕</td><td>kawa</td></tr>
      <tr><td class="en">juice 🧃</td><td>sok</td></tr>
    </table>

    <h3>Posiłki</h3>
    <table>
      <tr><td class="en">breakfast 🍳</td><td>śniadanie</td></tr>
      <tr><td class="en">lunch 🥪</td><td>lunch</td></tr>
      <tr><td class="en">dinner 🍽️</td><td>obiad (wieczorem)</td></tr>
    </table>

    <h3>Lubię / nie lubię</h3>
    <table>
      <tr><td class="en">I like pizza. 🍕</td><td>Lubię pizzę.</td></tr>
      <tr><td class="en">I love chocolate. 🍫</td><td>Uwielbiam czekoladę.</td></tr>
      <tr><td class="en">I don't like fish. 🐟</td><td>Nie lubię ryby.</td></tr>
      <tr><td class="en">I hate soup. 🍲</td><td>Nie cierpię zupy.</td></tr>
    </table>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>I like</b> = Lubię<br>
      • <b>I don't like</b> = Nie lubię<br>
      • Po <b>I like</b> rzeczownik bez "a": <span class="en">I like pizza.</span>
    </div>
  `,
  karta: [
    { type: "header", text: "A. Napisz po angielsku" },
    { type: "gap", text: '<span class="pl">jabłko:</span>', answers: ["apple"] },
    { type: "gap", text: '<span class="pl">chleb:</span>', answers: ["bread"] },
    { type: "gap", text: '<span class="pl">mleko:</span>', answers: ["milk"] },
    { type: "gap", text: '<span class="pl">woda:</span>', answers: ["water"] },
    { type: "gap", text: '<span class="pl">ser:</span>', answers: ["cheese"] },
    { type: "gap", text: '<span class="pl">jajko:</span>', answers: ["egg"] },
    { type: "gap", text: '<span class="pl">ryba:</span>', answers: ["fish"] },
    { type: "gap", text: '<span class="pl">herbata:</span>', answers: ["tea"] },
    { type: "header", text: "B. Uzupełnij" },
    { type: "gap", text: '<span class="en">I ________ pizza. 🍕 (lubię)</span>', answers: ["like"] },
    { type: "gap", text: '<span class="en">I ________ like fish. 🐟 (nie lubię)</span>', answers: ["don't", "do not"] },
    { type: "gap", text: '<span class="en">I ________ chocolate. 🍫 (uwielbiam)</span>', answers: ["love"] },
    { type: "gap", text: '<span class="en">Do you ________ pizza?</span>', answers: ["like"] },
    { type: "header", text: "C. Posiłki" },
    { type: "gap", text: '<span class="pl">śniadanie:</span>', answers: ["breakfast"] },
    { type: "gap", text: '<span class="pl">obiad (wieczorem):</span>', answers: ["dinner"] },
    { type: "gap", text: '<span class="pl">lunch:</span>', answers: ["lunch"] },
    { type: "header", text: "D. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Lubię pizzę.</span>', answers: ["i like pizza", "i like pizza."], wide: true },
    { type: "gap", text: '<span class="pl">Nie lubię ryby.</span>', answers: ["i don't like fish", "i do not like fish", "i don't like fish.", "i do not like fish."], wide: true },
    { type: "gap", text: '<span class="pl">Lubisz czekoladę?</span>', answers: ["do you like chocolate", "do you like chocolate?"], wide: true }
  ],
  test: [
    { q: "Co znaczy bread?", opcje: ["masło", "chleb", "ser", "jajko"], poprawna: 1, typ: "w", wyjasnienie: "Bread = chleb. Masło to butter, ser to cheese, jajko to egg. Przykład: I like bread with butter. = Lubię chleb z masłem." },
    { q: "Jak powiesz woda?", opcje: ["milk", "water", "tea", "juice"], poprawna: 1, typ: "w", wyjasnienie: "Water = woda. Mleko to milk, herbata to tea, sok to juice. Przykład: I drink water every day. = Piję wodę codziennie." },
    { q: "Co znaczy I like pizza?", opcje: ["Mam pizzę", "Lubię pizzę", "Jem pizzę", "Chcę pizzę"], poprawna: 1, typ: "w", wyjasnienie: "I like = Lubię. „Pizza” to pizza. I like pizza = Lubię pizzę. Przykład: She likes ice cream. = Ona lubi lody." },
    { q: "Jak powiesz Nie lubię ryby?", opcje: ["I no like fish", "I don't like fish", "I not like fish", "I doesn't like fish"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku mówisz „Nie lubię ryby”. Po angielsku I don't like fish — z „don't” (do not) przed „like”. Przykład: She doesn't like coffee. = Ona nie lubi kawy." },
    { q: "Co znaczy breakfast?", opcje: ["obiad", "kolacja", "śniadanie", "lunch"], poprawna: 2, typ: "w", wyjasnienie: "Breakfast = śniadanie. Obiad to dinner, kolacja to supper, lunch to lunch. Przykład: Breakfast is at seven. = Śniadanie jest o siódmej." },
    { q: "Które zdanie jest poprawne?", opcje: ["I like a pizza", "I like pizza", "I likes pizza", "I like pizzas"], poprawna: 1, typ: "r", wyjasnienie: "Po „I like” nie dodajemy „a” — mówimy ogólnie „I like pizza” (lubię pizzę jako potrawę). „I like a pizza” znaczy „lubię jedną pizzę”. Przykład: I like chocolate. = Lubię czekoladę." }
  ]
};

window.LESSON_DATA["A0-9"] = {
  tytul: "Ubrania",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Podstawowe ubrania</h3>
    <table>
      <tr><th>Angielski</th><th>Polski</th></tr>
      <tr><td class="en">T-shirt 👕</td><td>koszulka</td></tr>
      <tr><td class="en">shirt 👔</td><td>koszula</td></tr>
      <tr><td class="en">trousers 👖</td><td>spodnie (brytyjski)</td></tr>
      <tr><td class="en">pants 👖</td><td>spodnie (amerykański)</td></tr>
      <tr><td class="en">jeans 👖</td><td>dżinsy</td></tr>
      <tr><td class="en">skirt 👗</td><td>spódnica</td></tr>
      <tr><td class="en">dress 👗</td><td>sukienka</td></tr>
      <tr><td class="en">jacket 🧥</td><td>kurtka</td></tr>
      <tr><td class="en">coat 🧥</td><td>płaszcz</td></tr>
      <tr><td class="en">sweater 🧶</td><td>sweter</td></tr>
      <tr><td class="en">shoes 👟</td><td>buty</td></tr>
      <tr><td class="en">socks 🧦</td><td>skarpetki</td></tr>
      <tr><td class="en">hat 🧢</td><td>czapka</td></tr>
      <tr><td class="en">gloves 🧤</td><td>rękawiczki</td></tr>
      <tr><td class="en">scarf 🧣</td><td>szalik</td></tr>
    </table>

    <h3>Uwaga: trousers są zawsze w liczbie mnogiej</h3>
    <p>Po angielsku mówimy: <span class="en">These trousers are blue.</span> — <b>are</b>, nie <b>is</b>. Tak samo: <span class="en">jeans, socks, shoes</span>.</p>

    <h3>Co masz na sobie?</h3>
    <p><span class="en">What are you wearing?</span> - Co masz na sobie?</p>
    <p>Odpowiedź: <span class="en">I am wearing a blue T-shirt and black jeans.</span></p>

    <h3>Przymiotniki przed rzeczownikiem</h3>
    <p>Kolor idzie <b>przed</b> rzeczownikiem: <span class="en">a blue T-shirt</span> (nie "a T-shirt blue").</p>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>trousers / jeans / shoes / socks</b> — zawsze liczba mnoga: are<br>
      • Kolor zawsze <b>przed</b> rzeczownikiem<br>
      • Mam na sobie = <b>I am wearing</b>
    </div>
  `,
  karta: [
    { type: "header", text: "A. Napisz po angielsku" },
    { type: "gap", text: '<span class="pl">koszulka:</span>', answers: ["t-shirt", "tshirt", "t shirt", "shirt"] },
    { type: "gap", text: '<span class="pl">spodnie:</span>', answers: ["trousers", "pants", "jeans"] },
    { type: "gap", text: '<span class="pl">buty:</span>', answers: ["shoes"] },
    { type: "gap", text: '<span class="pl">skarpetki:</span>', answers: ["socks"] },
    { type: "gap", text: '<span class="pl">kurtka:</span>', answers: ["jacket"] },
    { type: "gap", text: '<span class="pl">czapka:</span>', answers: ["hat", "cap"] },
    { type: "gap", text: '<span class="pl">szalik:</span>', answers: ["scarf"] },
    { type: "header", text: "B. Uzupełnij" },
    { type: "gap", text: '<span class="en">I am ________ a blue T-shirt.</span>', answers: ["wearing"] },
    { type: "gap", text: '<span class="en">My trousers ________ black. (są)</span>', answers: ["are"] },
    { type: "gap", text: '<span class="en">These jeans ________ blue. (są)</span>', answers: ["are"] },
    { type: "header", text: "C. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Mam na sobie niebieską koszulkę.</span>', answers: ["i am wearing a blue t-shirt", "i'm wearing a blue t-shirt", "i am wearing a blue t-shirt.", "i'm wearing a blue t-shirt."], wide: true },
    { type: "gap", text: '<span class="pl">Mam czarne spodnie.</span>', answers: ["i have black trousers", "i have got black trousers", "i have black trousers.", "i have got black trousers."], wide: true },
    { type: "gap", text: '<span class="pl">Co masz na sobie?</span>', answers: ["what are you wearing", "what are you wearing?"], wide: true }
  ],
  test: [
    { q: "Co znaczy shoes?", opcje: ["skarpetki", "buty", "spodnie", "czapka"], poprawna: 1, typ: "w", wyjasnienie: "Shoes = buty. Skarpetki to socks, spodnie to trousers, czapka to hat. Przykład: I need new shoes. = Potrzebuję nowych butów." },
    { q: "Jak powiesz spodnie?", opcje: ["trouser", "trousers", "pant", "trouseres"], poprawna: 1, typ: "w", wyjasnienie: "Trousers = spodnie. Uwaga: to zawsze liczba mnoga — z „are”, nie „is”. Przykład: Her trousers are grey. = Jej spodnie są szare." },
    { q: "Które zdanie jest poprawne?", opcje: ["My trousers is black", "My trousers are black", "My trouser is black", "My trousers be black"], poprawna: 1, typ: "r", wyjasnienie: "Trousers to liczba mnoga — wymaga „are”, nie „is”. Mówisz My trousers are black. Przykład: His trousers are too long. = Jego spodnie są za długie." },
    { q: "Jak powiesz Mam na sobie czerwoną koszulkę?", opcje: ["I have a red T-shirt", "I am wearing a red T-shirt", "I wear a red T-shirt", "I red T-shirt wearing"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku mówisz „Mam na sobie czerwoną koszulkę”. Po angielsku I am wearing a red T-shirt — „wearing” to „mam na sobie”. Przykład: She is wearing a green dress. = Ona ma na sobie zieloną sukienkę." },
    { q: "Które zdanie jest poprawne?", opcje: ["a T-shirt blue", "a blue T-shirt", "blue a T-shirt", "T-shirt a blue"], poprawna: 1, typ: "r", wyjasnienie: "Po angielsku kolor idzie PRZED rzeczownikiem: a blue T-shirt (nie: a T-shirt blue). Przykład: a red jacket = czerwona kurtka." },
    { q: "Co znaczy socks?", opcje: ["buty", "skarpetki", "spodnie", "rękawiczki"], poprawna: 1, typ: "w", wyjasnienie: "Socks = skarpetki. Buty to shoes, spodnie to trousers, rękawiczki to gloves. Przykład: I have two pairs of socks. = Mam dwie pary skarpetek." }
  ]
};

window.LESSON_DATA["A0-10"] = {
  tytul: "Dom i pokoje",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Pokoje w domu</h3>
    <table>
      <tr><th>Angielski</th><th>Polski</th></tr>
      <tr><td class="en">house 🏠</td><td>dom</td></tr>
      <tr><td class="en">flat / apartment 🏢</td><td>mieszkanie</td></tr>
      <tr><td class="en">room</td><td>pokój</td></tr>
      <tr><td class="en">kitchen 🍳</td><td>kuchnia</td></tr>
      <tr><td class="en">bedroom 🛏️</td><td>sypialnia</td></tr>
      <tr><td class="en">bathroom 🚿</td><td>łazienka</td></tr>
      <tr><td class="en">living room 🛋️</td><td>salon</td></tr>
      <tr><td class="en">garden 🌳</td><td>ogród</td></tr>
    </table>

    <h3>Meble</h3>
    <table>
      <tr><td class="en">table</td><td>stół</td></tr>
      <tr><td class="en">chair</td><td>krzesło</td></tr>
      <tr><td class="en">bed 🛏️</td><td>łóżko</td></tr>
      <tr><td class="en">sofa 🛋️</td><td>kanapa</td></tr>
      <tr><td class="en">door 🚪</td><td>drzwi</td></tr>
      <tr><td class="en">window 🪟</td><td>okno</td></tr>
      <tr><td class="en">lamp 💡</td><td>lampa</td></tr>
    </table>

    <h3>There is / There are</h3>
    <p><b>There is</b> (pojedyncze): <span class="en">There is a table in the kitchen.</span></p>
    <p><b>There are</b> (wiele): <span class="en">There are two chairs in the kitchen.</span></p>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>There is</b> = jest (pojedyncze)<br>
      • <b>There are</b> = są (wiele)<br>
      • <b>in</b> = w (środku), <b>on</b> = na
    </div>
  `,
  karta: [
    { type: "header", text: "A. Napisz po angielsku" },
    { type: "gap", text: '<span class="pl">kuchnia:</span>', answers: ["kitchen"] },
    { type: "gap", text: '<span class="pl">sypialnia:</span>', answers: ["bedroom"] },
    { type: "gap", text: '<span class="pl">łazienka:</span>', answers: ["bathroom"] },
    { type: "gap", text: '<span class="pl">salon:</span>', answers: ["living room"] },
    { type: "gap", text: '<span class="pl">stół:</span>', answers: ["table"] },
    { type: "gap", text: '<span class="pl">krzesło:</span>', answers: ["chair"] },
    { type: "gap", text: '<span class="pl">łóżko:</span>', answers: ["bed"] },
    { type: "gap", text: '<span class="pl">okno:</span>', answers: ["window"] },
    { type: "gap", text: '<span class="pl">drzwi:</span>', answers: ["door"] },
    { type: "header", text: "B. There is czy there are?" },
    { type: "gap", text: '<span class="en">________ a table in the kitchen.</span>', answers: ["there is"] },
    { type: "gap", text: '<span class="en">________ two chairs in the kitchen.</span>', answers: ["there are"] },
    { type: "gap", text: '<span class="en">________ a bed in my bedroom.</span>', answers: ["there is"] },
    { type: "header", text: "C. in czy on?" },
    { type: "gap", text: '<span class="en">The lamp is ________ the table. (na)</span>', answers: ["on"] },
    { type: "gap", text: '<span class="en">The sofa is ________ the living room. (w)</span>', answers: ["in"] },
    { type: "header", text: "D. Przetłumacz" },
    { type: "gap", text: '<span class="pl">W kuchni jest stół.</span>', answers: ["there is a table in the kitchen", "there is a table in the kitchen.", "there's a table in the kitchen"], wide: true },
    { type: "gap", text: '<span class="pl">Mieszkam w dużym domu.</span>', answers: ["i live in a big house", "i live in a big house."], wide: true }
  ],
  test: [
    { q: "Co znaczy kitchen?", opcje: ["łazienka", "kuchnia", "sypialnia", "salon"], poprawna: 1, typ: "w", wyjasnienie: "Kitchen = kuchnia. Łazienka to bathroom, sypialnia to bedroom, salon to living room. Przykład: We eat dinner in the kitchen. = Jemy kolację w kuchni." },
    { q: "Jak powiesz łóżko?", opcje: ["table", "bed", "sofa", "chair"], poprawna: 1, typ: "w", wyjasnienie: "Bed = łóżko. Stół to table, kanapa to sofa, krzesło to chair. Przykład: My bed is very comfortable. = Moje łóżko jest bardzo wygodne." },
    { q: "Które jest poprawne?", opcje: ["There is two chairs", "There are two chairs", "There has two chairs", "There be two chairs"], poprawna: 1, typ: "r", wyjasnienie: "Gdy mówisz o wielu rzeczach (two chairs = dwa krzesła), używasz „There are”, nie „There is”. Przykład: There are three beds in the house. = W domu są trzy łóżka." },
    { q: "on the table znaczy:", opcje: ["w stole", "na stole", "pod stołem", "obok stołu"], poprawna: 1, typ: "w", wyjasnienie: "On = na. „on the table” = na stole. „In the table” = w stole (w środku). Przykład: The keys are on the table. = Klucze są na stole." },
    { q: "Co znaczy bathroom?", opcje: ["sypialnia", "łazienka", "kuchnia", "ogród"], poprawna: 1, typ: "w", wyjasnienie: "Bathroom = łazienka. Sypialnia to bedroom, kuchnia to kitchen, ogród to garden. Przykład: I brush my teeth in the bathroom. = Myję zęby w łazience." },
    { q: "Które zdanie jest poprawne?", opcje: ["The sofa is on the living room", "The sofa is in the living room", "The sofa on living room is", "The sofa is at the living room"], poprawna: 1, typ: "r", wyjasnienie: "Gdy mówisz, że coś jest w pomieszczeniu (wewnątrz), używasz „in”, nie „on”. The sofa is in the living room. = Kanapa jest w salonie." }
  ]
};

window.LESSON_DATA["A0-11"] = {
  tytul: "Zwierzęta",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Zwierzęta domowe (pets)</h3>
    <table>
      <tr><td class="en">dog 🐶</td><td>pies</td></tr>
      <tr><td class="en">cat 🐱</td><td>kot</td></tr>
      <tr><td class="en">rabbit 🐰</td><td>królik</td></tr>
      <tr><td class="en">hamster 🐹</td><td>chomik</td></tr>
      <tr><td class="en">fish 🐟</td><td>rybka</td></tr>
      <tr><td class="en">bird 🐦</td><td>ptak</td></tr>
      <tr><td class="en">parrot 🦜</td><td>papuga</td></tr>
    </table>

    <h3>Zwierzęta w zoo / na farmie</h3>
    <table>
      <tr><td class="en">lion 🦁</td><td>lew</td></tr>
      <tr><td class="en">tiger 🐯</td><td>tygrys</td></tr>
      <tr><td class="en">elephant 🐘</td><td>słoń</td></tr>
      <tr><td class="en">monkey 🐵</td><td>małpa</td></tr>
      <tr><td class="en">bear 🐻</td><td>niedźwiedź</td></tr>
      <tr><td class="en">cow 🐮</td><td>krowa</td></tr>
      <tr><td class="en">horse 🐴</td><td>koń</td></tr>
      <tr><td class="en">pig 🐷</td><td>świnia</td></tr>
      <tr><td class="en">duck 🦆</td><td>kaczka</td></tr>
    </table>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>pet</b> = zwierzę domowe<br>
      • <b>dog</b> = pies, <b>cat</b> = kot<br>
      • <b>I have a dog</b> — z "a" przed zwierzęciem
    </div>
  `,
  karta: [
    { type: "header", text: "A. Napisz po angielsku" },
    { type: "gap", text: '<span class="pl">pies:</span>', answers: ["dog"] },
    { type: "gap", text: '<span class="pl">kot:</span>', answers: ["cat"] },
    { type: "gap", text: '<span class="pl">rybka:</span>', answers: ["fish"] },
    { type: "gap", text: '<span class="pl">ptak:</span>', answers: ["bird"] },
    { type: "gap", text: '<span class="pl">królik:</span>', answers: ["rabbit"] },
    { type: "gap", text: '<span class="pl">koń:</span>', answers: ["horse"] },
    { type: "gap", text: '<span class="pl">krowa:</span>', answers: ["cow"] },
    { type: "gap", text: '<span class="pl">lew:</span>', answers: ["lion"] },
    { type: "header", text: "B. Liczba mnoga" },
    { type: "gap", text: '<span class="en">one dog → two ________</span>', answers: ["dogs"] },
    { type: "gap", text: '<span class="en">one cat → three ________</span>', answers: ["cats"] },
    { type: "header", text: "C. Uzupełnij" },
    { type: "gap", text: '<span class="en">I have ________ dog. (mam psa)</span>', answers: ["a"] },
    { type: "gap", text: '<span class="en">My cat ________ small.</span>', answers: ["is"] },
    { type: "gap", text: '<span class="en">I ________ have a pet. (nie mam)</span>', answers: ["don't", "do not"] },
    { type: "header", text: "D. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Mam psa.</span>', answers: ["i have a dog", "i have a dog.", "i have got a dog"], wide: true },
    { type: "gap", text: '<span class="pl">Mój kot jest mały.</span>', answers: ["my cat is small", "my cat is small."], wide: true },
    { type: "gap", text: '<span class="pl">Czy masz zwierzę?</span>', answers: ["do you have a pet", "do you have a pet?", "have you got a pet"], wide: true }
  ],
  test: [
    { q: "Co znaczy dog?", opcje: ["kot", "pies", "koń", "krowa"], poprawna: 1, typ: "w", wyjasnienie: "Dog = pies. Kot to cat, koń to horse, krowa to cow. Przykład: My dog likes to play. = Mój pies lubi się bawić." },
    { q: "Jak powiesz kot?", opcje: ["dog", "cat", "bird", "fish"], poprawna: 1, typ: "w", wyjasnienie: "Cat = kot. Pies to dog, ptak to bird, rybka to fish. Przykład: Our cat sleeps all day. = Nasz kot śpi cały dzień." },
    { q: "Które zdanie jest poprawne?", opcje: ["I have dog", "I have a dog", "I have dogs a", "I a dog have"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku mówisz „Mam psa”. Po angielsku I have a dog — z „a” przed „dog” (jeden pies). Przykład: She has a rabbit. = Ona ma królika." },
    { q: "Co znaczy pet?", opcje: ["zwierzę domowe", "pies", "kot", "farma"], poprawna: 0, typ: "w", wyjasnienie: "Pet = zwierzę domowe. Pies to dog, kot to cat, farma to farm. Przykład: What is your favourite pet? = Jakie jest twoje ulubione zwierzę domowe?" },
    { q: "Co znaczy lion?", opcje: ["tygrys", "lew", "niedźwiedź", "słoń"], poprawna: 1, typ: "w", wyjasnienie: "Lion = lew. Tygrys to tiger, niedźwiedź to bear, słoń to elephant. Przykład: The lion is the king of animals. = Lew jest królem zwierząt." },
    { q: "Jak zapytać Masz zwierzę?", opcje: ["You have a pet?", "Do you have a pet?", "Have you pet?", "You pet have?"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku pytasz „Masz zwierzę?”. Po angielsku pytanie tworzysz przez Do you have...? — „Do” na początku + podmiot + have. Przykład: Does she have a pet? = Czy ona ma zwierzę?" }
  ]
};

window.LESSON_DATA["A0-12"] = {
  tytul: "Dni tygodnia i miesiące",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Dni tygodnia</h3>
    <table>
      <tr><td class="en">Monday</td><td>poniedziałek</td></tr>
      <tr><td class="en">Tuesday</td><td>wtorek</td></tr>
      <tr><td class="en">Wednesday</td><td>środa</td></tr>
      <tr><td class="en">Thursday</td><td>czwartek</td></tr>
      <tr><td class="en">Friday</td><td>piątek</td></tr>
      <tr><td class="en">Saturday</td><td>sobota</td></tr>
      <tr><td class="en">Sunday</td><td>niedziela</td></tr>
    </table>

    <h3>Miesiące</h3>
    <table>
      <tr><td class="en">January</td><td>styczeń</td></tr>
      <tr><td class="en">February</td><td>luty</td></tr>
      <tr><td class="en">March</td><td>marzec</td></tr>
      <tr><td class="en">April</td><td>kwiecień</td></tr>
      <tr><td class="en">May</td><td>maj</td></tr>
      <tr><td class="en">June</td><td>czerwiec</td></tr>
      <tr><td class="en">July</td><td>lipiec</td></tr>
      <tr><td class="en">August</td><td>sierpień</td></tr>
      <tr><td class="en">September</td><td>wrzesień</td></tr>
      <tr><td class="en">October</td><td>październik</td></tr>
      <tr><td class="en">November</td><td>listopad</td></tr>
      <tr><td class="en">December</td><td>grudzień</td></tr>
    </table>

    <h3>Uwaga: zawsze wielką literą!</h3>
    <p>Dni tygodnia i miesiące piszemy <b>wielką literą</b>: <span class="en">Monday</span>, <span class="en">January</span>.</p>

    <h3>Przyimki</h3>
    <p><span class="en">on Monday</span> - w poniedziałek<br>
    <span class="en">in January</span> - w styczniu</p>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • Dni i miesiące <b>zawsze wielką literą</b><br>
      • <b>on + dzień</b>: on Monday<br>
      • <b>in + miesiąc</b>: in May
    </div>
  `,
  karta: [
    { type: "header", text: "A. Napisz po angielsku" },
    { type: "gap", text: '<span class="pl">poniedziałek:</span>', answers: ["monday"] },
    { type: "gap", text: '<span class="pl">środa:</span>', answers: ["wednesday"] },
    { type: "gap", text: '<span class="pl">piątek:</span>', answers: ["friday"] },
    { type: "gap", text: '<span class="pl">sobota:</span>', answers: ["saturday"] },
    { type: "gap", text: '<span class="pl">styczeń:</span>', answers: ["january"] },
    { type: "gap", text: '<span class="pl">marzec:</span>', answers: ["march"] },
    { type: "gap", text: '<span class="pl">maj:</span>', answers: ["may"] },
    { type: "gap", text: '<span class="pl">grudzień:</span>', answers: ["december"] },
    { type: "header", text: "B. on czy in?" },
    { type: "gap", text: '<span class="en">________ Monday (w poniedziałek)</span>', answers: ["on"] },
    { type: "gap", text: '<span class="en">________ May (w maju)</span>', answers: ["in"] },
    { type: "gap", text: '<span class="en">________ Saturday (w sobotę)</span>', answers: ["on"] },
    { type: "gap", text: '<span class="en">________ December (w grudniu)</span>', answers: ["in"] },
    { type: "header", text: "C. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Dzisiaj jest poniedziałek.</span>', answers: ["today is monday", "today is monday."], wide: true },
    { type: "gap", text: '<span class="pl">Moje urodziny są w maju.</span>', answers: ["my birthday is in may", "my birthday is in may."], wide: true },
    { type: "gap", text: '<span class="pl">W poniedziałek idę do szkoły.</span>', answers: ["i go to school on monday", "i go to school on monday."], wide: true }
  ],
  test: [
    { q: "Co znaczy Wednesday?", opcje: ["poniedziałek", "wtorek", "środa", "czwartek"], poprawna: 2, typ: "w", wyjasnienie: "Wednesday = środa. Poniedziałek to Monday, wtorek to Tuesday, czwartek to Thursday. Przykład: We have English on Wednesday. = Mamy angielski w środę." },
    { q: "Jak powiesz styczeń?", opcje: ["June", "January", "July", "March"], poprawna: 1, typ: "w", wyjasnienie: "January = styczeń. Czerwiec to June, lipiec to July, marzec to March. Przykład: January is the first month of the year. = Styczeń jest pierwszym miesiącem roku." },
    { q: "Który przyimek z dniami?", opcje: ["in Monday", "on Monday", "at Monday", "by Monday"], poprawna: 1, typ: "p", wyjasnienie: "Z dniami tygodnia używamy „on”: on Monday = w poniedziałek. „In” z miesiącami, „at” z godzinami. Przykład: We have a test on Friday. = Mamy test w piątek." },
    { q: "Który przyimek z miesiącami?", opcje: ["in May", "on May", "at May", "by May"], poprawna: 0, typ: "p", wyjasnienie: "Z miesiącami używamy „in”: in May = w maju. „On” z dniami, „at” z godzinami. Przykład: I have holidays in July. = Mam wakacje w lipcu." },
    { q: "Co znaczy evening?", opcje: ["rano", "popołudnie", "wieczór", "noc"], poprawna: 2, typ: "w", wyjasnienie: "Evening = wieczór. Rano to morning, popołudnie to afternoon, noc to night. Przykład: In the evening I read books. = Wieczorem czytam książki." },
    { q: "Jak piszemy dni tygodnia?", opcje: ["z małej litery", "z wielkiej litery", "bez różnicy", "tylko pierwszy dzień z wielkiej"], poprawna: 1, typ: "w", wyjasnienie: "Dni tygodnia i miesiące po angielsku piszemy ZAWSZE wielką literą: Monday, January. To inaczej niż po polsku. Przykład: My birthday is in April. = Moje urodziny są w kwietniu." }
  ]
};

window.LESSON_DATA["A0-13"] = {
  tytul: "Podstawowe czasowniki",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Najważniejsze czasowniki</h3>
    <table>
      <tr><td class="en">go</td><td>iść / jechać 🚶</td></tr>
      <tr><td class="en">eat</td><td>jeść 🍽️</td></tr>
      <tr><td class="en">drink</td><td>pić 🥤</td></tr>
      <tr><td class="en">sleep</td><td>spać 😴</td></tr>
      <tr><td class="en">like</td><td>lubić ❤️</td></tr>
      <tr><td class="en">love</td><td>kochać 💖</td></tr>
      <tr><td class="en">want</td><td>chcieć 🎯</td></tr>
      <tr><td class="en">work</td><td>pracować 💼</td></tr>
      <tr><td class="en">play</td><td>bawić się ⚽</td></tr>
      <tr><td class="en">read</td><td>czytać 📖</td></tr>
      <tr><td class="en">write</td><td>pisać ✍️</td></tr>
      <tr><td class="en">speak</td><td>mówić 💬</td></tr>
      <tr><td class="en">listen</td><td>słuchać 👂</td></tr>
      <tr><td class="en">watch</td><td>oglądać 📺</td></tr>
      <tr><td class="en">live</td><td>mieszkać 🏠</td></tr>
    </table>

    <h3>Odmiana - Present Simple</h3>
    <p><b>Tylko w 3. osobie (he / she / it) dodajemy -s.</b></p>
    <table>
      <tr><th>Osoba</th><th>go</th><th>like</th></tr>
      <tr><td class="en">I / You / We / They</td><td class="en">go</td><td class="en">like</td></tr>
      <tr><td class="en">He / She / It</td><td class="en">goes</td><td class="en">likes</td></tr>
    </table>

    <h3>Pisownia -s</h3>
    <table>
      <tr><td>Zazwyczaj <b>+s</b></td><td class="en">like → likes</td></tr>
      <tr><td>Po -s, -sh, -ch, -x, -o → <b>+es</b></td><td class="en">go → goes, watch → watches</td></tr>
    </table>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • 3. osoba → czasownik <b>+ -s</b><br>
      • <b>I like</b>, ale <b>he likeS</b><br>
      • <b>go → goes</b>, <b>watch → watches</b>
    </div>
  `,
  karta: [
    { type: "header", text: "A. Uzupełnij w 3. osobie" },
    { type: "gap", text: '<span class="en">I like → He ________</span>', answers: ["likes"] },
    { type: "gap", text: '<span class="en">I live → She ________</span>', answers: ["lives"] },
    { type: "gap", text: '<span class="en">I go → He ________</span>', answers: ["goes"] },
    { type: "gap", text: '<span class="en">I watch → She ________</span>', answers: ["watches"] },
    { type: "gap", text: '<span class="en">I play → He ________</span>', answers: ["plays"] },
    { type: "header", text: "B. Wybierz poprawną formę" },
    { type: "gap", text: '<span class="en">She ________ (like / likes) pizza.</span>', answers: ["likes"] },
    { type: "gap", text: '<span class="en">We ________ (go / goes) to school.</span>', answers: ["go"] },
    { type: "gap", text: '<span class="en">He ________ (watch / watches) TV.</span>', answers: ["watches"] },
    { type: "header", text: "C. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Ona lubi pizzę.</span>', answers: ["she likes pizza", "she likes pizza."], wide: true },
    { type: "gap", text: '<span class="pl">On chodzi do szkoły.</span>', answers: ["he goes to school", "he goes to school."], wide: true },
    { type: "gap", text: '<span class="pl">Mieszkam w Warszawie.</span>', answers: ["i live in warsaw", "i live in warsaw."], wide: true },
    { type: "gap", text: '<span class="pl">Ona ogląda telewizję.</span>', answers: ["she watches tv", "she watches tv."], wide: true }
  ],
  test: [
    { q: "Jak powiesz Ona lubi?", opcje: ["She like", "She likes", "She liking", "She is like"], poprawna: 1, typ: "p", wyjasnienie: "W trzeciej osobie (she) czasownik dostaje końcówkę -s: likes. „She like” jest błędne. Przykład: She likes coffee. = Ona lubi kawę." },
    { q: "Które jest poprawne?", opcje: ["He go to school", "He goes to school", "He going to school", "He gone to school"], poprawna: 1, typ: "r", wyjasnienie: "Czasownik „go” w trzeciej osobie (he) przyjmuje formę „goes” (końcówka -es po -o). Przykład: My father goes to work at 8. = Mój ojciec chodzi do pracy o 8." },
    { q: "Co znaczy sleep?", opcje: ["jeść", "spać", "pić", "chodzić"], poprawna: 1, typ: "w", wyjasnienie: "Sleep = spać. Jeść to eat, pić to drink, chodzić to go. Przykład: I sleep eight hours every night. = Śpię osiem godzin każdej nocy." },
    { q: "Jak powiesz Oni mieszkają w Krakowie?", opcje: ["They lives in Kraków", "They live in Kraków", "They living in Kraków", "They is live in Kraków"], poprawna: 1, typ: "p", wyjasnienie: "Z „they” (oni) czasownik jest w formie podstawowej — bez -s. Mówisz They live in Kraków. Przykład: They live in a big house. = Oni mieszkają w dużym domu." },
    { q: "watch → (3. osoba):", opcje: ["watchs", "watches", "watch", "watching"], poprawna: 1, typ: "w", wyjasnienie: "Czasowniki zakończone na -ch, -sh, -s, -x, -o w 3. osobie dostają -es: watch → watches. Przykład: He watches films on Fridays. = On ogląda filmy w piątki." },
    { q: "Co znaczy read?", opcje: ["pisać", "czytać", "mówić", "słuchać"], poprawna: 1, typ: "w", wyjasnienie: "Read = czytać. Pisać to write, mówić to speak, słuchać to listen. Przykład: My sister reads a lot. = Moja siostra dużo czyta." }
  ]
};

window.LESSON_DATA["A0-14"] = {
  tytul: "Czasownik to be (am / is / are)",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Być - jedno z najważniejszych słów</h3>
    <p>Angielskie "być" ma trzy formy w czasie teraźniejszym: <b>am, is, are</b>.</p>
    <table>
      <tr><th>Osoba</th><th>Forma</th><th>Skrót</th><th>Przykład</th></tr>
      <tr><td class="en">I</td><td class="en">am</td><td class="en">I'm</td><td class="en">I am a student.</td></tr>
      <tr><td class="en">You</td><td class="en">are</td><td class="en">you're</td><td class="en">You are my friend.</td></tr>
      <tr><td class="en">He</td><td class="en">is</td><td class="en">he's</td><td class="en">He is tall.</td></tr>
      <tr><td class="en">She</td><td class="en">is</td><td class="en">she's</td><td class="en">She is nice.</td></tr>
      <tr><td class="en">It</td><td class="en">is</td><td class="en">it's</td><td class="en">It is a cat.</td></tr>
      <tr><td class="en">We</td><td class="en">are</td><td class="en">we're</td><td class="en">We are happy.</td></tr>
      <tr><td class="en">They</td><td class="en">are</td><td class="en">they're</td><td class="en">They are at home.</td></tr>
    </table>

    <h3>Trzy grupy</h3>
    <ul>
      <li><b>am</b> — tylko z <span class="en">I</span></li>
      <li><b>is</b> — z <span class="en">he, she, it</span></li>
      <li><b>are</b> — z <span class="en">you, we, they</span></li>
    </ul>

    <h3>Przeczenie</h3>
    <p><span class="en">I am not / I'm not</span> — nie jestem</p>
    <p><span class="en">He is not / He isn't</span> — nie jest</p>
    <p><span class="en">We are not / We aren't</span> — nie jesteśmy</p>

    <h3>Pytanie</h3>
    <p><span class="en">Are you a student?</span> — Czy jesteś studentem?</p>
    <p><span class="en">Is she your sister?</span> — Czy ona jest twoją siostrą?</p>
    <p>Odpowiedź: <span class="en">Yes, I am. / No, I'm not.</span></p>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>I → am</b>, <b>he / she / it → is</b>, <b>you / we / they → are</b><br>
      • Skróty: I'm, you're, he's, she's, it's, we're, they're<br>
      • Mam 12 lat → <b>I am 12.</b> (nie "I have 12")
    </div>
  `,
  karta: [
    { type: "header", text: "A. am, is czy are?" },
    { type: "gap", text: '<span class="en">I ________ from Poland.</span>', answers: ["am"] },
    { type: "gap", text: '<span class="en">She ________ my sister.</span>', answers: ["is"] },
    { type: "gap", text: '<span class="en">They ________ my friends.</span>', answers: ["are"] },
    { type: "gap", text: '<span class="en">He ________ 10 years old.</span>', answers: ["is"] },
    { type: "gap", text: '<span class="en">We ________ at school.</span>', answers: ["are"] },
    { type: "gap", text: '<span class="en">You ________ a student.</span>', answers: ["are"] },
    { type: "header", text: "B. Skróty" },
    { type: "gap", text: '<span class="en">I am = ________</span>', answers: ["i'm"] },
    { type: "gap", text: '<span class="en">She is = ________</span>', answers: ["she's"] },
    { type: "gap", text: '<span class="en">We are = ________</span>', answers: ["we're"] },
    { type: "gap", text: '<span class="en">They are = ________</span>', answers: ["they're"] },
    { type: "header", text: "C. Przeczenie" },
    { type: "gap", text: '<span class="en">She is nice. → She ________ nice.</span>', answers: ["isn't", "is not"] },
    { type: "gap", text: '<span class="en">They are at home. → They ________ at home.</span>', answers: ["aren't", "are not"] },
    { type: "header", text: "D. Pytanie" },
    { type: "gap", text: '<span class="en">________ you a student?</span>', answers: ["are"] },
    { type: "gap", text: '<span class="en">________ she your sister?</span>', answers: ["is"] },
    { type: "gap", text: '<span class="en">________ they at home?</span>', answers: ["are"] },
    { type: "header", text: "E. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Jestem z Polski.</span>', answers: ["i am from poland", "i'm from poland", "i am from poland.", "i'm from poland."], wide: true },
    { type: "gap", text: '<span class="pl">Ona ma 12 lat.</span>', answers: ["she is 12", "she is twelve", "she's 12", "she's twelve"], wide: true },
    { type: "gap", text: '<span class="pl">Oni są w szkole.</span>', answers: ["they are at school", "they're at school", "they are at school."], wide: true },
    { type: "gap", text: '<span class="pl">Czy ona jest twoją siostrą?</span>', answers: ["is she your sister", "is she your sister?"], wide: true }
  ],
  test: [
    { q: "Które jest poprawne?", opcje: ["I is", "I am", "I are", "I be"], poprawna: 1, typ: "r", wyjasnienie: "Z zaimkiem „I” (ja) czasownik „to be” ma formę „am”. Przykład: I am a student. = Jestem uczniem." },
    { q: "She ________ my friend.", opcje: ["am", "is", "are", "be"], poprawna: 1, typ: "p", wyjasnienie: "Z „she” (ona) czasownik „to be” ma formę „is”. Przykład: She is my teacher. = Ona jest moją nauczycielką." },
    { q: "They ________ at school.", opcje: ["am", "is", "are", "be"], poprawna: 2, typ: "p", wyjasnienie: "Z „they” (oni/one) czasownik „to be” ma formę „are”. Przykład: They are at home. = Oni są w domu." },
    { q: "Jak powiesz Ona ma 12 lat?", opcje: ["She has 12 years", "She is 12", "She have 12", "She 12"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku mówisz „Ona ma 12 lat”. Po angielsku dosłownie „Ona jest 12” — She is 12. Nie „She has 12”. Przykład: My brother is ten years old. = Mój brat ma dziesięć lat." },
    { q: "Skrót od We are to:", opcje: ["we'are", "were", "we're", "weare"], poprawna: 2, typ: "w", wyjasnienie: "We are = we're. Apostrofa zastępuje pominiętą literę „a”. Przykład: We're at school. = Jesteśmy w szkole." },
    { q: "Jak zapytać Czy jesteś studentem?", opcje: ["You are a student?", "Are you a student?", "Is you a student?", "Do you student?"], poprawna: 1, typ: "p", wyjasnienie: "W pytaniach z „to be” przestawiasz słowa: „You are” → „Are you?”. Przykład: Is she your friend? = Czy ona jest twoją przyjaciółką?" }
  ]
};

window.LESSON_DATA["A0-15"] = {
  tytul: "Czasownik have got",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Mieć - have got / have</h3>
    <p>W brytyjskim angielskim "mieć" to najczęściej <b>have got</b>. W amerykańskim wystarczy <b>have</b>.</p>
    <table>
      <tr><th>Osoba</th><th>have got</th><th>Skrót</th></tr>
      <tr><td class="en">I / You / We / They</td><td class="en">have got</td><td class="en">I've got</td></tr>
      <tr><td class="en">He / She / It</td><td class="en">has got</td><td class="en">he's got</td></tr>
    </table>

    <h3>Przykłady</h3>
    <table>
      <tr><td class="en">I have got a dog. 🐶</td><td>Mam psa.</td></tr>
      <tr><td class="en">She has got blue eyes. 👁️</td><td>Ona ma niebieskie oczy.</td></tr>
      <tr><td class="en">They have got a big house. 🏠</td><td>Oni mają duży dom.</td></tr>
    </table>

    <h3>Przeczenie - haven't got / hasn't got</h3>
    <p><span class="en">I haven't got a car.</span> — Nie mam samochodu.</p>
    <p><span class="en">She hasn't got a cat.</span> — Ona nie ma kota.</p>

    <h3>Pytanie</h3>
    <p><span class="en">Have you got a pen?</span> — Czy masz długopis?</p>
    <p><span class="en">Has she got a brother?</span> — Czy ona ma brata?</p>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • <b>I / you / we / they + have got</b><br>
      • <b>he / she / it + has got</b> (z "s"!)<br>
      • Przeczenie: <b>haven't got / hasn't got</b>
    </div>
  `,
  karta: [
    { type: "header", text: "A. have got czy has got?" },
    { type: "gap", text: '<span class="en">I ________ got a dog.</span>', answers: ["have", "'ve"] },
    { type: "gap", text: '<span class="en">She ________ got a brother.</span>', answers: ["has", "'s"] },
    { type: "gap", text: '<span class="en">We ________ got a big house.</span>', answers: ["have", "'ve"] },
    { type: "gap", text: '<span class="en">He ________ got a bike.</span>', answers: ["has", "'s"] },
    { type: "gap", text: '<span class="en">They ________ got two cats.</span>', answers: ["have", "'ve"] },
    { type: "header", text: "B. Skróty" },
    { type: "gap", text: '<span class="en">I have got = ________</span>', answers: ["i've got"] },
    { type: "gap", text: '<span class="en">She has got = ________</span>', answers: ["she's got"] },
    { type: "gap", text: '<span class="en">They have got = ________</span>', answers: ["they've got"] },
    { type: "header", text: "C. Przeczenie" },
    { type: "gap", text: '<span class="en">I have got a car. → I ________ got a car.</span>', answers: ["haven't", "have not"] },
    { type: "gap", text: '<span class="en">She has got a cat. → She ________ got a cat.</span>', answers: ["hasn't", "has not"] },
    { type: "header", text: "D. Pytanie" },
    { type: "gap", text: '<span class="en">________ you got a pen?</span>', answers: ["have"] },
    { type: "gap", text: '<span class="en">________ she got a brother?</span>', answers: ["has"] },
    { type: "header", text: "E. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Mam psa.</span>', answers: ["i have got a dog", "i've got a dog", "i have a dog", "i have got a dog."], wide: true },
    { type: "gap", text: '<span class="pl">Ona ma niebieskie oczy.</span>', answers: ["she has got blue eyes", "she's got blue eyes", "she has blue eyes", "she has got blue eyes."], wide: true },
    { type: "gap", text: '<span class="pl">Nie mam samochodu.</span>', answers: ["i haven't got a car", "i have not got a car", "i don't have a car", "i haven't got a car."], wide: true },
    { type: "gap", text: '<span class="pl">Czy masz długopis?</span>', answers: ["have you got a pen", "have you got a pen?", "do you have a pen", "do you have a pen?"], wide: true }
  ],
  test: [
    { q: "She ________ got a cat.", opcje: ["have", "has", "is", "are"], poprawna: 1, typ: "p", wyjasnienie: "Z „she” (ona) używamy „has got” (z „s”). Przykład: He has got a dog. = On ma psa." },
    { q: "Które jest poprawne?", opcje: ["I has got a dog", "I have got a dog", "I have get a dog", "I got have a dog"], poprawna: 1, typ: "r", wyjasnienie: "Z zaimkiem „I” używamy „have got” (nie „has got”, bo „has” tylko z he/she/it). Przykład: We have got a new car. = Mamy nowy samochód." },
    { q: "Jak powiesz Nie mam samochodu?", opcje: ["I not have a car", "I haven't got a car", "I no have a car", "I don't got a car"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku mówisz „Nie mam samochodu”. Po angielsku I haven't got a car — „haven't got” to „nie mam”. Przykład: She hasn't got a bike. = Ona nie ma roweru." },
    { q: "Jak zapytać Czy masz psa?", opcje: ["Have you got a dog?", "Has you got a dog?", "Do you got a dog?", "Are you got a dog?"], poprawna: 0, typ: "p", wyjasnienie: "Pytanie z „have got” tworzysz przez przestawienie: Have you got...? (nie „Has you got”). Przykład: Has he got a cat? = Czy on ma kota?" },
    { q: "He ________ got a bike.", opcje: ["have", "has", "is", "are"], poprawna: 1, typ: "p", wyjasnienie: "Z „he” (on) używamy „has got” (z „s”). Przykład: She has got a new dress. = Ona ma nową sukienkę." },
    { q: "Skrót od I have got to:", opcje: ["I'have got", "I've got", "I got", "I have'got"], poprawna: 1, typ: "w", wyjasnienie: "I have got = I've got. Apostrofa zastępuje pominięte „ha”. Przykład: I've got a new phone. = Mam nowy telefon." }
  ]
};

window.LESSON_DATA["A0-16"] = {
  tytul: "Proste zdania i pytania",
  poziom: "A0",
  dzial: "A0",
  teoria: `
    <h3>Kolejność słów w zdaniu</h3>
    <p>Po angielsku kolejność jest <b>stała</b>: <b>Kto?</b> → <b>Co robi?</b> → <b>Co?</b></p>
    <table>
      <tr><th>Kto</th><th>Co robi</th><th>Co</th></tr>
      <tr><td class="en">I</td><td class="en">like</td><td class="en">pizza.</td></tr>
      <tr><td class="en">She</td><td class="en">reads</td><td class="en">books.</td></tr>
      <tr><td class="en">We</td><td class="en">watch</td><td class="en">TV.</td></tr>
    </table>

    <h3>Pytania ogólne (Yes/No)</h3>
    <table>
      <tr><td class="en">Do you like pizza?</td><td>Czy lubisz pizzę?</td></tr>
      <tr><td class="en">Does she like pizza?</td><td>Czy ona lubi pizzę?</td></tr>
      <tr><td class="en">Are you a student?</td><td>Czy jesteś studentem?</td></tr>
    </table>
    <p>Odpowiedź: <span class="en">Yes, I do. / No, I don't.</span></p>

    <h3>Pytania szczegółowe (Wh-)</h3>
    <table>
      <tr><td class="en">What</td><td>co / jaki</td></tr>
      <tr><td class="en">Where</td><td>gdzie</td></tr>
      <tr><td class="en">When</td><td>kiedy</td></tr>
      <tr><td class="en">Who</td><td>kto</td></tr>
      <tr><td class="en">Why</td><td>dlaczego</td></tr>
      <tr><td class="en">How</td><td>jak</td></tr>
    </table>

    <h3>Przeczenie - don't / doesn't</h3>
    <p><span class="en">I don't like fish.</span> — Nie lubię ryby.</p>
    <p><span class="en">She doesn't like fish.</span> — Ona nie lubi ryby.</p>
    <p><b>Uwaga:</b> w 3. osobie → <b>doesn't</b>, i czasownik bez -s: <span class="en">She doesn't like</span>.</p>

    <div class="tip-box">
      <b>Zapamiętaj:</b><br>
      • Kolejność: <b>Kto → co robi → co</b><br>
      • Pytanie: <b>Do / Does / Are / Is</b> na początku<br>
      • Po <b>doesn't</b> czasownik <b>bez -s</b>
    </div>
  `,
  karta: [
    { type: "header", text: "A. Ułóż zdanie" },
    { type: "gap", text: '<span class="en">[pizza / I / like] → ________</span>', answers: ["i like pizza", "i like pizza."], wide: true },
    { type: "gap", text: '<span class="en">[books / reads / she] → ________</span>', answers: ["she reads books", "she reads books."], wide: true },
    { type: "gap", text: '<span class="en">[TV / watch / we] → ________</span>', answers: ["we watch tv", "we watch tv."], wide: true },
    { type: "header", text: "B. do czy does?" },
    { type: "gap", text: '<span class="en">________ you like pizza?</span>', answers: ["do"] },
    { type: "gap", text: '<span class="en">________ she like pizza?</span>', answers: ["does"] },
    { type: "gap", text: '<span class="en">________ they live in Warsaw?</span>', answers: ["do"] },
    { type: "header", text: "C. Wstaw słowo pytające" },
    { type: "gap", text: '<span class="en">________ is your name? — My name is Anna.</span>', answers: ["what"] },
    { type: "gap", text: '<span class="en">________ do you live? — In Kraków.</span>', answers: ["where"] },
    { type: "gap", text: '<span class="en">________ old are you? — I am twelve.</span>', answers: ["how"] },
    { type: "header", text: "D. Przeczenie" },
    { type: "gap", text: '<span class="en">I like fish. → I ________ like fish.</span>', answers: ["don't", "do not"] },
    { type: "gap", text: '<span class="en">She likes fish. → She ________ like fish.</span>', answers: ["doesn't", "does not"] },
    { type: "header", text: "E. Przetłumacz" },
    { type: "gap", text: '<span class="pl">Lubię pizzę.</span>', answers: ["i like pizza", "i like pizza."], wide: true },
    { type: "gap", text: '<span class="pl">Ona czyta książki.</span>', answers: ["she reads books", "she reads books."], wide: true },
    { type: "gap", text: '<span class="pl">Czy lubisz pizzę?</span>', answers: ["do you like pizza", "do you like pizza?"], wide: true },
    { type: "gap", text: '<span class="pl">Gdzie mieszkasz?</span>', answers: ["where do you live", "where do you live?"], wide: true },
    { type: "gap", text: '<span class="pl">Ona nie lubi ryby.</span>', answers: ["she doesn't like fish", "she does not like fish", "she doesn't like fish.", "she does not like fish."], wide: true }
  ],
  test: [
    { q: "Które zdanie jest poprawne?", opcje: ["Pizza I like", "I like pizza", "Like I pizza", "I pizza like"], poprawna: 1, typ: "r", wyjasnienie: "Po angielsku kolejność jest stała: Kto + co robi + co. I like pizza. (Ja lubię pizzę). Przykład: She reads books. = Ona czyta książki." },
    { q: "________ she like pizza?", opcje: ["Do", "Does", "Is", "Are"], poprawna: 1, typ: "p", wyjasnienie: "W pytaniach z trzecią osobą (she) używamy „Does” na początku. Przykład: Does he like tea? = Czy on lubi herbatę?" },
    { q: "Jak zapytać Gdzie mieszkasz?", opcje: ["Where you live?", "Where do you live?", "Where live you?", "You live where?"], poprawna: 1, typ: "p", wyjasnienie: "Po polsku pytasz „Gdzie mieszkasz?”. Po angielsku Where do you live? — słowo pytające + do + osoba + czasownik. Przykład: Where do they live? = Gdzie oni mieszkają?" },
    { q: "Które jest poprawne?", opcje: ["She doesn't likes fish", "She doesn't like fish", "She don't like fish", "She not like fish"], poprawna: 1, typ: "r", wyjasnienie: "Po „doesn't” czasownik wraca do formy podstawowej — bez -s: She doesn't like fish. Przykład: He doesn't like coffee. = On nie lubi kawy." },
    { q: "How old are you? znaczy:", opcje: ["Gdzie jesteś?", "Ile masz lat?", "Jak się masz?", "Kim jesteś?"], poprawna: 1, typ: "w", wyjasnienie: "Po polsku pytasz „Ile masz lat?”. Po angielsku How old are you? — dosłownie „Jak jesteś stary?”. Przykład: How old is your sister? — She is ten. = Ile lat ma twoja siostra? — Ma dziesięć lat." },
    { q: "Które słowo pytające znaczy kiedy?", opcje: ["What", "Where", "When", "Who"], poprawna: 2, typ: "w", wyjasnienie: "When = kiedy. What to co, Where to gdzie, Who to kto. Przykład: When does the film start? = Kiedy zaczyna się film?" }
  ]
};
