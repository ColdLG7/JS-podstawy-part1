// Podstawy JavaScript
//-------------------------------//
// 1. Zmienna - służy do przechowywania danych
//-------------------------------//
// let - zmienna, której wartość może się zmieniać
let imie = "Jan";
// const - stała, której wartość nie może się zmieniać
const nazwisko = "Kowalski";
//-------------------------------//
// var - starszy sposób (lepiej uzywac let i const)
var wiek = 30;
//-------------------------------//

// 2. Typy danych
//-------------------------------//
// string - tekst (w cudzysłowie)
let miasto = "Warszawa";
// number - liczba (bez cudzysłowu)
let liczba = 42;
// boolean - prawda/fałsz
let czyUczen=true;
//-------------------------------//
// 3. Operacje matematyczne
//-------------------------------//
// Dodawanie
let suma = 5 + 3; // 8
// Odejmowanie
let roznica = 10 - 4; // 6
// Mnożenie
let iloczyn = 6 * 7;
// Dzielenie
let iloraz = 20 / 5; // 4
//-------------------------------//
// 4. Wyswietlanie informacji
//-------------------------------//
// console.log() - wyświetla konsoli przeglądarki (F12)
console.log("Witaj w konsoli");
console.log("Imie:", imie);
console.log("Wiek:", wiek);
// 5. Funkcje - bloki kodu, które mozna wielokrotnie uzywać
//-------------------------------//
// funkcja bezparametrow 
function powitanie() {
    //alert() - wyswietla okienko z komunikatem
    alert("Witaj w świecie JavaScript!");
}
// Funkcja z parametrami
function obliczenieSuma(a, b) {
    // return - zwraca wynik z funkcji
    return a + b;
}
//-------------------------------//
// Funkcje sprawdzające wiek 
function sprawdzWiek(wiek) {
    // if - instrukcja warunkowa (jeśli)
    if (wiek >= 18) {
        return "Jesteś pełnoletni.";
    } else {
        // else - w przeciwnym wypadku
        return "Jesteś niepełnoletni.";
    }

    // 6. Pętle - powtarza kod okresloną liczbę razy
    //-------------------------------//
    //funkcja z petli for
    function liczbaODjednegodoN(n) {
        //pusty string do przechowywania wyniku
        let wynik = "";
    }
    // for - pętla: zaczyna się od 1, kończy na n, zwiększa o 1
    for (let i = 1; i <= n; i++) {
        // += - dodaje do istniejącej tekstu
        wynik += i + " ";
    }
    // zwraca wynik
    return wynik;
}
// 7. Interakcja z html (Document Object Model)
//-------------------------------//
// Czekamy aż cała strona się załaduje
document.addEventListener("DOMContentLoaded", function() {
    // querySelector() - znajduje element w html po id 
    const btnPowitanie = document.querySelector("#btnPowitanie");
    const btnoblicznia = document.querySelector("#btnOblicznia");
    const btnwiek = document.querySelector("#btnWiek");
    const btnpentla = document.querySelector("#btnPentla");
    const divWynik = document.querySelector("#divWynik");
    // addEventListener() - nasłuchuje kliknięcia
    btnPowitanie.addEventListener("click", function() {
        // zmienia wartosc html elementu
        divWynik.innerHTML = "<h3>Powitanie</h3><p>Witaj" + imie + " " + nazwisko + "!</p>";
    });
    // Obsługa przycisku obliczenia 
    btnOblicznia.addEventListener("click", function() {
        //propmt() - zmiana tekstu na liczbe całkowitą
        let liczba1 = prompt("Podaj pierwszą liczbę:");
        let liczba2 = prompt("Podaj drugą liczbę:");
        // zmieniamy na liczbę
        liczba1 = parseInt(liczba1);
        liczba2 = parseInt(liczba2);
        // wywołanie funkcji obliczsume()
        let wynikobliczen = obliczSume(liczba1 , liczba2);
        // wyświetlenie wyniku
        divWynik.innerHTML = "<h3>Obliczenia</h3><p>" + liczba1 + " + " + liczba2 + " = " + wynikobliczen + "</p>";      
    });
    // Obsługa przycisku sprawdzania wieku
    btnWiek.addEventListener("click", function() {
        // Pobieramy wiek od użytkownika
        let wiekUzytkownika = prompt("ile masz lat?");
        // zmianiamy na liczbę 
        wiekUzytkownika = parseInt(wiekUzytkownika);
        // wywołanie funkcji sprawdzWiek()
        let komunikat = sprawdzWiek(wiekUzytkownika);
        // wyświetlenie wyniku
        divWynik.innerHTML = "<h3>Sprawdzenie wieku</h3><p>Masz" + wiekUzytkownika + "lat. " + komunikat + "</p>";
    });
    // Obsługa przycisku z pętli
    btnPentla.addEventListener("click", function() {
        // Pobieramy liczbę od użytkownika
        let ile = prompt("DO jakiej liczby policzyć?");
        // zmieniamy na liczbę 
        ile = parseInt(ile);
        // wywołanie funkcję z petli
        let liczby = liczbaODjednegodoN(ile);
        // wyświetlenie wyniku
        divWynik.innerHTML = "<h3>Liczby od 1 do " + ile + "</h3><p>" + liczby + "</p>";
    });
    // informacja w konsoli, ze skrypt działa
    console.log("Skrypt JavaScript został załadowany poprawnie!");
    console.log("Otwórz konsolę (F12), aby zobaczyć więcej informacji.");
});